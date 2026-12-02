import express from "express";
import { validate } from "../../middlewares/auth/validate.js";
import { authJwt } from "../../middlewares/auth/authJwt.js";
import { user, userLogin } from "../../schema/user/user_schema.js";
import { createUserController, loginUserController, logoutUserController, dadosUserController, deleteUserController } from "../../controllers/user/index.js";

const router = express.Router();

router.post("/signup", validate(user), createUserController);
router.post("/login", validate(userLogin), loginUserController);
router.post("/logout", authJwt, logoutUserController);
router.get("/me", authJwt, dadosUserController);
router.delete("/delete", authJwt, deleteUserController);

export default router;