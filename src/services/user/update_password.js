import argon2 from "argon2";

import { findByUserId, updatePasswordModel } from "../../models/user/user_model.js";
import { UserError } from "../../errors/app_error.js";
import { PASSWORDCONFIG } from "../../utils/user/sanitize_user.js";

export async function updatePasswordUserService(dados, id) {
  const { passwordCurrent, newPassword } = dados;
  const passwordUser = await findByUserId(id);
  
  if (!passwordUser) {
    throw new UserError(undefined, undefined, "ERROR_NOT_FOUND", 404);
  }
  
  const isValid = await argon2.verify(passwordUser.password, passwordCurrent);

  if(!isValid) {
    throw new UserError("senha incorreta", undefined, "PASSWORD_INAVLID", 401);
  }

  const newPasswordUser = await argon2.hash(newPassword, PASSWORDCONFIG);

  const data = await updatePasswordModel(newPasswordUser, id);
  return data;
}