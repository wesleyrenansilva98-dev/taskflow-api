import { updateEmailUserService } from "../../services/user/index.js";

export async function updateEmailUserController(req, res, next) {
  try {
    const id = req.userId;
    const data = req.body;
    await updateEmailUserService(id, data);
    return res.status(200).json({
      success: true,
      message: "email atualizado com sucesso",
      type: "EMAIL_UPDATE"
    });
  } catch (err) {
    next(err);
  }
}