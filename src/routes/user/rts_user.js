import express from "express";
import { validate } from "../../middlewares/auth/validate.js";
import { authJwt } from "../../middlewares/auth/authJwt.js";
import { user, userLogin, passwordUpdate, emailUpdate } from "../../schema/user/user_schema.js";
import { createUserController, loginUserController, logoutUserController, dadosUserController, deleteUserController, updatePasswordUserController, updateEmailUserController } from "../../controllers/user/index.js";

const router = express.Router();

router.post("/signup", validate(user), createUserController);
router.post("/login", validate(userLogin), loginUserController);
router.post("/logout", authJwt, logoutUserController);
router.get("/me", authJwt, dadosUserController);
router.delete("/delete", authJwt, deleteUserController);
router.patch("/updatePass", authJwt, validate(passwordUpdate), updatePasswordUserController);
router.patch("/updateEmail", authJwt, validate(emailUpdate), updateEmailUserController)

export default router;