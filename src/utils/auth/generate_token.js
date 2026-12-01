import jwt from "jsonwebtoken";

export function generateJwt(id) {
  return jwt.sign({sub: String(id)}, process.env.JWT_SECRET, { expiresIn: "1d"})
}