import { Router } from "express";
import { getCategory } from "../controllers/getCategory.js";

export const categoryRouter = Router({ mergeParams: true });

categoryRouter.get("/", getCategory);
