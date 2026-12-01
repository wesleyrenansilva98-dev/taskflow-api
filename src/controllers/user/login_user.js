import { loginUserService } from "../../services/user/index.js";
import { CONFIG_COOKIE } from "../../utils/auth/cookie_config.js";

export async function loginUserController(req, res, next) {
  try {
    const dados = req.body;
    const reqLogin = await loginUserService(dados);
    console.log(reqLogin.token)
    res.cookie("access_token", reqLogin.token, CONFIG_COOKIE);
    return res.status(200).json({
      success: true,
      message: "login realizado com sucesso",
      type: "LOGIN_SUCCESSFULLY"
    })
  } catch (err) {
    next(err);
  }
}