import { Router } from "express";
import { addNewCategory, getCategory } from "../controllers/getCategory.js";
import { addNewCategoryForm } from "../controllers/addNewCategory.js";

export const categoryRouter = Router({ mergeParams: true });

categoryRouter.get("/new", addNewCategoryForm);
categoryRouter.post("/new", addNewCategory);
categoryRouter.get("/", getCategory);
