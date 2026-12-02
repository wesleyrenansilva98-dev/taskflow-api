import { deleteUserService } from "../../services/user/index.js";
import { CONFIG_COOKIE } from "../../utils/auth/cookie_config.js";

export async function deleteUserController(req, res, next) {
  const id = req.userId;
  await deleteUserService(id);
  res.clearCookie("access_token", CONFIG_COOKIE);
  return res.status(200).json({
    success: true,
    message: "usuario deletado com sucesso",
    type: "DELETE_SUCCESSFULLY"
  });
}