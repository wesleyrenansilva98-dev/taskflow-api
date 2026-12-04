import { updatePasswordUserService } from "../../services/user/index.js";

export async function updatePasswordUserController(req, res, next) {
  try {
    const dados = req.body;
    const id = req.userId;
    await updatePasswordUserService(dados, id);
    return res.status(200).json({
      success: true,
      message: "senha atualizada com sucesso",
      type: "NEW_PASSWORD"
    });
  } catch (err) {
    next(err);
  }
}