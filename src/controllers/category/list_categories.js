import { listCategoryUserService } from "../../services/category/index.js";

export async function listCategoryUserController(req, res) {
  const id = req.userId;
  const data = await listCategoryUserService(id);
  return res.status(200).json({
    sucess: true,
    data,
  })
}