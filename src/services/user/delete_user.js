import { deleteUserModel } from "../../models/user/user_model.js";

export async function deleteUserService(id) {
  await deleteUserModel(id);
}