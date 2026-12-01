import { searchUser } from "../../models/user/user_model.js";

export async function dadosUserService(id) {
  const dados = await searchUser(id);
  return dados;
}