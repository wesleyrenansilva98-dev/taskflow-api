import express from "express";
import cors from "cors";
import helmet from "helmet";

import { errHandler } from "../middlewares/global/errHandler.js";

const app = express();

app.use(cors({
  origin: "http://localhost:3365", credentials: true
}));
app.use(helmet());
app.use(express.json());
app.use(errHandler);

export default app;