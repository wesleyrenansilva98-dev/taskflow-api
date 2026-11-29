import { createUserService } from "../../services/user/index.js";

export async function  createUserController(req, res, next) {
  try {
    const dados = req.body;
    const reqUser = await createUserService(dados);
    return res.status(201).json({
      success: true,
      message: "conta criada com sucesso",
      type: "REGISTERED_SUCCESSFULLY"
    });
  } catch (err) {
    next(err)
  }
}