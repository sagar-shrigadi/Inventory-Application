import { Router } from "express";
import { getIndex } from "../controllers/getIndex.js";

export const indexRouter = Router();

indexRouter.get("/", getIndex);
