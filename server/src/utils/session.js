import bcrypt from "bcrypt";
import prisma from "../lib/prisma.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "./jwt.js";

//hlprs
function getExpirationDate() {
  const expires = new Date();

  // 30 days
  expires.setDate(expires.getDate() + 30);

  return expires;
}

//create session
export async function createSession(user, req) {
  // Create empty session first to obtain its id

  const session = await prisma.sessions.create({
    data: {
      user_id: user.id,
      refresh_token_hash: "",
      user_agent: req.get("user-agent") || null,
      ip_address: req.ip || null,
      expires_at: getExpirationDate(),
    },
  });

//generate token
  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(
    user,
    session.id
  );

  //hash refresh token
  const hash = await bcrypt.hash(refreshToken, 10);

  //store hash
  await prisma.sessions.update({
    where: {
      id: session.id,
    },
    data: {
      refresh_token_hash: hash,
    },
  });

  return {
    accessToken,
    refreshToken,
    session,
  };
}

//verify session
export async function verifySession(refreshToken) {
  //verify JWT
  const payload = verifyRefreshToken(refreshToken);

  //find session
  const session = await prisma.sessions.findUnique({
    where: {
      id: payload.sessionId,
    },
    include: {
      users: true,
    },
  });

  if (!session)
    throw new Error("Session not found.");

  //expired
  if (session.expires_at < new Date()) {
    await prisma.sessions.delete({
      where: {
        id: session.id,
      },
    });

    throw new Error("Session expired.");
  }

  //compare hash
  const valid = await bcrypt.compare(
    refreshToken,
    session.refresh_token_hash
  );

  if (!valid)
    throw new Error("Invalid refresh token.");

  return {
    session,
    user: session.users,
  };
}

//rotate session
export async function rotateSession(refreshToken, req) {
  const { session, user } =
    await verifySession(refreshToken);

  // create replacement session first
  const newSession = await createSession(user, req);

  // only now remove the old one
  await deleteSession(session.id);

  return { ...newSession, user };
}

//delete one session
export async function deleteSession(sessionId) {
  await prisma.sessions.delete({
    where: {
      id: sessionId,
    },
  });
}

//delete all sessions
export async function deleteAllSessions(userId) {
  await prisma.sessions.deleteMany({
    where: {
      user_id: userId,
    },
  });
}