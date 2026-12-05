import jwt from "jsonwebtoken";
import { AppError } from "../../errors/app_error.js";
import { findBySession } from "../../models/session/session_model.js";

export async function authJwt(req, res, next) {
  const token = req.cookies?.access_token;
  if (!token) {
    return next(new AppError("Faça login novamente", undefined));
  }
  try {
    
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const userId = Number(payload.sub);
    const jti = payload.jti;
    
    if (!Number.isSafeInteger(userId) || userId <= 0 || typeof jti !== "string") {
      return next(new AppError("token inválido", undefined));
    }
    
    const session = await findBySession(userId, jti);
    
    if (!session) {
      return next(new AppError("Sessão inválida", undefined));
    }
    req.userId = userId;
    req.jti = jti;
  } catch (err) {
    
    if (err instanceof jwt.TokenExpiredError) {
      return next(new AppError("Token expirado", undefined, "TOKEN_EXPIRED"));
    }
    
    if (err instanceof jwt.JsonWebTokenError) {
      return next(new AppError("Token inválido", undefined, "TOKEN_INVALID"));
    }

    return next(err);
    
  }
  return next()
}