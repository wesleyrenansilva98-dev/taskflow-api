import express from "express";
import { validate } from "../../middlewares/auth/validate.js";
import { user, userLogin } from "../../schema/user/user_schema.js";
import { createUserController, loginUserController } from "../../controllers/user/index.js";

const router = express.Router();

router.post("/signup", validate(user), createUserController);
router.post("/login", validate(userLogin), loginUserController);

export default router;