import argon2 from "argon2";

import { findByUserEmail } from "../../models/user/user_model.js";
import { createSession } from '../../models/session/session_model.js';
import { randomUUID } from "crypto";
import { PASSWORDCONFIG } from "../../utils/user/sanitize_user.js";
import { generateJwt } from "../../utils/auth/generate_token.js";
import { AppError } from "../../errors/app_error.js";

const DUMMY_HASH = await argon2.hash(randomUUID(), PASSWORDCONFIG);

export async function loginUserService(dados) {
  const { email, password } = dados;
  const searchUser = await findByUserEmail(email);
  const passwordTarget = searchUser ? searchUser.password : DUMMY_HASH;
  const isvalid = await argon2.verify(passwordTarget, password);
  
  if (!searchUser || !isvalid) {
    throw new AppError("credenciais inválidas", undefined, "LOGIN_ERROR")
  }
  
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const jti = randomUUID();
  
  await createSession(searchUser.id, jti, expiresAt);
  
  const token = generateJwt(searchUser.id, jti);
  
  return {token};
}