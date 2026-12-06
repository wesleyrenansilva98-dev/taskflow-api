import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { errHandler } from "../middlewares/global/errHandler.js";

import user from "../routes/user/rts_user.js";
import category from "../routes/category/rts_category.js";

const app = express();

app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:3365", credentials: true
}));
app.use(helmet());
app.use(express.json());
app.use("/taskflow/user", user);
app.use("/taskflow/category", category);
app.use(errHandler);

export default app;