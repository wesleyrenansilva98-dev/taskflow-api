import { createCategoryModel } from "../../models/category/category_model.js";
import { UserError } from "../../errors/app_error.js";

export async function createCategoryService(id, categoryname) {
  try {
    const dataCategory = await createCategoryModel(id, categoryname);
    return dataCategory;
  } catch (err) {
    if (err.code === "23505" && err.constraint === "categories_user_id_category_name_key") {
      throw new UserError("você já possui essa categoria", undefined, "ERROR_CATEGORY_DUPLICATE", 409);
    }
  }
}