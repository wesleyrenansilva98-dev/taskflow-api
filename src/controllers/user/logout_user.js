import { CONFIG_COOKIE } from "../../utils/auth/cookie_config.js";

export function logoutUserController(req, res) {
  res.clearCookie("access_token", CONFIG_COOKIE);
  return res.status(200).json({
    success: true,
    message: "logout realizado com sucesso",
    type: "LOGOUT_SUCCESSFULLY"
  });
}