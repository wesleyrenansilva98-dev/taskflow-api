import jwt from "jsonwebtoken";
import { AppError } from "../../errors/app_error.js";

export function authJwt(req, res, next) {
  const token = req.cookies?.access_token;
  if (!token) {
    return next(new AppError("Faça login novamente", undefined));
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = Number(payload.sub);
  } catch (error) {
    return next(new AppError("sessão expirado ou token não enviado", undefined));
  }
  return next()
}