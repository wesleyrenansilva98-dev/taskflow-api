import { createCategoryService } from "../../services/category/index.js";

export async function createCategoryController(req, res, next) {
  try {
    const id = req.userId;
    const { categoryname } = req.body;
    const data = await createCategoryService(id, categoryname);
    return res.status(201).json({
      success: true,
      data,
      type: "CATEGORY_SUCCESSFULLY"
    });
  } catch (err) {
    next(err);
  }
}