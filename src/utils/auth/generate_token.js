import jwt from "jsonwebtoken";

export function generateJwt(id, jti) {
  return jwt.sign({ jti }, process.env.JWT_SECRET, { 
    subject: String(id),
    expiresIn: "1d"
  });
}