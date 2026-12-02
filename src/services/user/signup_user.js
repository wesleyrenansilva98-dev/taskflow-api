import argon2 from "argon2";
import { createUserModel } from "../../models/user/user_model.js";
import { UserError } from "../../errors/app_error.js";
import { PASSWORDCONFIG, DUPLICATE_EMAIL } from "../../utils/user/sanitize_user.js";

export async function createUserService(dados) {
  try {
    const { name, email, password} = dados;
    const passwordHash = await argon2.hash(password, PASSWORDCONFIG);
    await createUserModel(name, email, passwordHash);
  } catch (error) {
    if (error.code === "23505" && error.constraint === "users_email_key") {
      throw new UserError("dados existentes", DUPLICATE_EMAIL, "DUPLICATE_ERROR", 409)
    };
    throw error;
  }
}