import express from "express";
import { validate } from "../../middlewares/auth/validate.js";
import { user } from "../../schema/user/user_schema.js";
import { createUserController } from "../../controllers/user/index.js";

const router = express.Router();

router.post("/signup", validate(user), createUserController);

export default router;