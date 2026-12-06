import { listCategory } from "../../models/category/category_model.js";

export async function listCategoryUserService(id) {
  const dataCategory = await listCategory(id);
  return dataCategory;
}