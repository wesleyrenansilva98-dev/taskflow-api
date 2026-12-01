import { dadosUserService } from "../../services/user/index.js";

export async function dadosUserController(req, res) {
  const id = req.userId;
  const dados = await dadosUserService(id);
  return res.status(200).json({
    success: true,
    dados,
    type: "SEARCH_USER "
  })
}