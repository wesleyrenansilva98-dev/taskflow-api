import express from "express";
import { authJwt } from "../../middlewares/auth/authJwt.js";
import { validate } from "../../middlewares/auth/validate.js";
import { category } from "../../schema/category/category_schema.js";
import { createCategoryController, listCategoryUserController } from "../../controllers/category/index.js";

const router = express.Router();

router.use(authJwt);

router.post("/create", validate(category), createCategoryController);
router.get("/list", listCategoryUserController);

export default router;