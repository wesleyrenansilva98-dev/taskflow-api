import { UserError } from "../../errors/app_error.js";

export function errHandler(err, req, res, next) {
  if (err instanceof UserError) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      details: err.details,
      type: err.type
    });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    errMsg: err.message,
    message: "Ocorreu um erro",
    type: "INTERNAL_ERROR"
  })
}
