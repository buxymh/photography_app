import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
//import { generateToken } from "../utils/jwt.js";
//import { createSession } from "../utils/session.js";
import transporter from "../utils/mail.js";
import { verifyGoogleToken } from "../utils/google.js";
import { OAuth2Client } from "google-auth-library";
import {
  createSession,
  rotateSession,
  deleteSession,
  deleteAllSessions,
  verifySession,
} from "../utils/session.js";

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

export const register = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      date_of_birth,
      city,
      country,
    } = req.body;

const normalizedUsername = username;
const normalizedEmail = email;
const normalizedCity = city || null;
const normalizedCountry = country || null;

    const existingEmail = await prisma.users.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (existingEmail) {
      return res.status(409).json({
        error: "Email already exists",
      });
    }

    const existingUsername = await prisma.users.findUnique({
      where: {
        username: normalizedUsername,
      },
    });

    if (existingUsername) {
      return res.status(409).json({
        error: "Username already exists",
      });
    }

if (!date_of_birth) {
  return res.status(400).json({ error: "Date of birth is required." });
}

const birthDate = new Date(date_of_birth);

if (isNaN(birthDate.getTime())) {
  return res.status(400).json({ error: "Invalid date of birth." });
}

const today = new Date();

let age =
  today.getFullYear() - birthDate.getFullYear();

const monthDifference =
  today.getMonth() - birthDate.getMonth();

if (
  monthDifference < 0 ||
  (monthDifference === 0 &&
    today.getDate() < birthDate.getDate())
) {
  age--;
}

if (age < 14) {
  return res.status(400).json({
    error:
      "You must be at least 14 years old to create an account.",
  });
}

const verificationCode = Math.floor(
  100000 + Math.random() * 900000
).toString();

const verificationExpiry = new Date(
  Date.now() + 10 * 60 * 1000
);

    const password_hash = await bcrypt.hash(password, 10);

    const newUser = await prisma.users.create({
      data: {
        username: normalizedUsername,
        email: normalizedEmail,
        password_hash,
        city: normalizedCity,
        country: normalizedCountry,
        email_verified: false,
        verification_code: verificationCode,
        verification_expiry: verificationExpiry,
        date_of_birth: date_of_birth
          ? new Date(date_of_birth)
          : null,
      },
    });
try {
await transporter.sendMail({
  from: `"Eidolens" <${process.env.EMAIL_USER}>`,
  to: normalizedEmail,
  subject: "Verify your Eidolens account",
  html: `
    <h2>Welcome to Eidolens!</h2>
    <p>Your verification code is:</p>
    <h1>${verificationCode}</h1>
    <p>This code expires in 10 minutes.</p>
  `,
});
  } catch (emailError) {
  console.log("Failed to send verification email:", emailError);
}

return res.status(201).json({
  user: {
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
    avatar_url: newUser.avatar_url,
  },
});

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const googleRegister = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        error: "Google credential is required.",
      });
    }

    const ticket =
      await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

    const payload = ticket.getPayload();

    const email = payload.email.toLowerCase();
    const username = payload.email
      .split("@")[0]
      .trim();

    const display_name = payload.name;
    const avatar_url = payload.picture;


// Check if email already exists
const existingUser = await prisma.users.findUnique({
  where: {
    email,
  },
});

if (existingUser) {
  return res.status(409).json({
    error:
      "An account with this email already exists. Please log in instead.",
  });
}

// Generate a unique username if needed
let finalUsername = username;
let counter = 1;

while (
  await prisma.users.findUnique({
    where: {
      username: finalUsername,
    },
  })
) {
  finalUsername = `${username}${counter}`;
  counter++;
}

// Create the user
const newUser = await prisma.users.create({
  data: {
    username: finalUsername,
    email,
    display_name,
    avatar_url,
    google_id: payload.sub,
    email_verified: true,        //google accounts are already verified
    password_hash: null,
    verification_code: null,
    verification_expiry: null,
  },
});

// Generate JWT
const { accessToken, refreshToken } = await createSession(newUser, req);

res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none",
  maxAge: 30 * 24 * 60 * 60 * 1000,
  path: "/",
});

return res.json({
  accessToken,
  user: { id: newUser.id, username: newUser.username, email: newUser.email, avatar_url: newUser.avatar_url },
});

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Google registration failed.",
    });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { email, code } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.users.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    if (user.email_verified) {
      return res.status(400).json({
        error: "Email already verified.",
      });
    }

    if (user.verification_code !== code) {
      return res.status(400).json({
        error: "Invalid verification code.",
      });
    }

    if (
      !user.verification_expiry ||
      new Date() > user.verification_expiry
    ) {
      return res.status(400).json({
        error: "Verification code expired.",
      });
    }

    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        email_verified: true,
        verification_code: null,
        verification_expiry: null,
      },
    });

const { accessToken, refreshToken } = await createSession(user, req);

res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none",
  maxAge: 30 * 24 * 60 * 60 * 1000,
  path: "/",
});

return res.json({
  accessToken,
  user: { id: user.id, username: user.username, email: user.email, avatar_url: user.avatar_url },
});

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Email verification failed.",
    });
  }
};

export const resendVerificationCode = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: "Email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.users.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    if (user.email_verified) {
      return res.status(400).json({
        error: "Email is already verified.",
      });
    }

    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const verificationExpiry = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        verification_code: verificationCode,
        verification_expiry: verificationExpiry,
      },
    });

try {
await transporter.sendMail({
  from: `"Eidolens" <${process.env.EMAIL_USER}>`,
  to: normalizedEmail,
  subject: "Verify your Eidolens account",
  html: `
    <h2>Verify your Eidolens account</h2>
    <p>Your new verification code is:</p>
    <h1>${verificationCode}</h1>
    <p>This code expires in 10 minutes.</p>
  `,
});
} catch (emailError) {
  console.log("Failed to resend verification email:", emailError);
}
    
    res.json({
      message: "Verification code sent successfully.",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Failed to resend verification code.",
    });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        error: "Google credential is required.",
      });
    }

    const payload = await verifyGoogleToken(credential);

    const {
      sub,
      email,
      name,
      picture,
      email_verified,
    } = payload;

    if (!email_verified) {
      return res.status(401).json({
        error: "Google email is not verified.",
      });
    }

    let user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      const usernameBase = email.split("@")[0];

      let username = usernameBase;
      let counter = 1;

      while (
        await prisma.users.findUnique({
          where: { username },
        })
      ) {
        username = `${usernameBase}${counter}`;
        counter++;
      }

      user = await prisma.users.create({
        data: {
          username,
          email,
          password_hash: "",
          avatar_url: picture,
          email_verified: true,
          google_id: sub,
        },
      });
    } else {
      if (!user.google_id) {
        user = await prisma.users.update({
          where: {
            id: user.id,
          },
          data: {
            google_id: sub,
            email_verified: true,
          },
        });
      }
    }

const { accessToken, refreshToken } = await createSession(user, req);

res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none",
  maxAge: 30 * 24 * 60 * 60 * 1000,
  path: "/",
});

return res.json({
  accessToken,
  user: { id: user.id, username: user.username, email: user.email, avatar_url: user.avatar_url },
});

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Google authentication failed.",
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return res.status(404).json({
        error: "No account exists with this email.",
      });
    }

    const verificationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const verificationExpiry = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        verification_code: verificationCode,
        verification_expiry: verificationExpiry,
      },
    });
try {
await transporter.sendMail({
  from: `"Eidolens" <${process.env.EMAIL_USER}>`,
  to: email,
  subject: "Reset your Eidolens password",
  html: `
    <h2>Reset your password</h2>
    <p>Your password reset code is:</p>
    <h1>${verificationCode}</h1>
    <p>This code expires in 10 minutes.</p>
  `,
});
} catch (emailError) {
  console.log("Failed to send password reset email:", emailError);
  return res.status(500).json({ error: "Failed to send reset email. Please try again." });
}
    
    return res.json({
      message: "Verification code sent successfully.",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Failed to send verification code.",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, code, password } = req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.users.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    if (user.verification_code !== code) {
      return res.status(400).json({
        error: "Invalid verification code.",
      });
    }

    if (
      !user.verification_expiry ||
      new Date() > user.verification_expiry
    ) {
      return res.status(400).json({
        error: "Verification code expired.",
      });
    }

    const password_hash = await bcrypt.hash(password, 10);

    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        password_hash,
        verification_code: null,
        verification_expiry: null,
      },
    });

    return res.json({
      message: "Password updated successfully.",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Password reset failed.",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.users.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    if (user.deleted_at) {
      return res.status(403).json({
        error: "Account has been deactivated",
      });
    }

    if (!user.password_hash) {
      return res.status(401).json({
        error: "Please log in using Google.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    if (!user.email_verified) {
      return res.status(403).json({
        error: "Please verify your email before logging in.",
      });
    }

const {
  accessToken,
  refreshToken,
} = await createSession(user, req);

res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "none", // use "none" + secure:true only if frontend/backend are on different HTTPS domains
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  path: "/",
});

return res.json({
  accessToken,
  user: {
    id: user.id,
    username: user.username,
    email: user.email,
    avatar_url: user.avatar_url,
  },
});

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Login failed",
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        error: "Refresh token missing.",
      });
    }

    const {
      accessToken,
      refreshToken: newRefreshToken,
      user,
    } = await rotateSession(refreshToken, req);

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      path: "/",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar_url: user.avatar_url,
      },
    });

  } catch (error) {
    console.log(error);

    return res.status(401).json({
      error: "Invalid or expired refresh token.",
    });
  }
};

export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const { session } =
      await verifySession(refreshToken);

    await deleteSession(session.id);

    res.json({
      message: "Logged out successfully.",
    });

  } catch (error) {
    console.log(error);

    res.status(401).json({
      error: "Invalid refresh token.",
    });
  }
};

export const logoutAll = async (req, res) => {
  try {
    await deleteAllSessions(req.user.id);

    res.json({
      message: "Logged out from all devices.",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Logout failed.",
    });
  }
};

export const getCurrentUser = async (req, res) => {};
