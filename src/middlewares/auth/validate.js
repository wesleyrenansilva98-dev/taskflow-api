import { UserError } from "../../errors/app_error.js";

export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const msg = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        details: issue.message
      }));
      throw new UserError("dados incorretos", msg, "USER_ERROR");
    }
    req.body = result.data;
    next();
  }
}