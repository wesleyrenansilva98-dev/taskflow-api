import { CONFIG_COOKIE } from "../../utils/auth/cookie_config.js";
import { revokedSession } from "../../models/session/session_model.js";

export async function logoutUserController(req, res) {

  const user_id = req.userId;
  const jti = req.jti;

  await revokedSession(user_id, jti);
  
  res.clearCookie("access_token", CONFIG_COOKIE);
  return res.status(200).json({
    success: true,
    message: "logout realizado com sucesso",
    type: "LOGOUT_SUCCESSFULLY"
  });
}