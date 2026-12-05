import { findByEmailUserId,updateEmailModel } from "../../models/user/user_model.js";
import { UserError } from "../../errors/app_error.js";
import { DUPLICATE_EMAIL } from "../../utils/user/sanitize_user.js";

export async function updateEmailUserService(id, data) {
  try {
    const { newEmail } = data;
    const isValidEmail = await findByEmailUserId(id);
    
    if (newEmail === isValidEmail.email) {
      throw new UserError("novo email precisa ser diferente do atual", undefined, "EMAIL_INCORRET");
    }
    
    await updateEmailModel(newEmail, id);
  } catch (err) {
    if (err.code === "23505" && err.constraint === "users_email_key") {
      throw new UserError("dados existentes", DUPLICATE_EMAIL, "DUPLICATE_ERROR", 409)
    }
    throw err;
  }
}