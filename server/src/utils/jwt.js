import jwt from "jsonwebtoken";

export function generateToken(user) {
  console.log("SIGN SECRET:", process.env.JWT_SECRET);
  console.log("generateToken called");
    console.log("generateToken received:", user);
    
console.log(user);
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );
}