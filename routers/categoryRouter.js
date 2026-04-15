import { Router } from "express";
import {
  addNewCategory,
  editSelectedCategory,
  getCategory,
  showEditCategoryForm,
} from "../controllers/getCategory.js";
import { addNewCategoryForm } from "../controllers/addNewCategory.js";

export const categoryRouter = Router({ mergeParams: true });

categoryRouter.get("/edit/:id", showEditCategoryForm);
categoryRouter.post("/edit/:id", editSelectedCategory);
categoryRouter.get("/new", addNewCategoryForm);
categoryRouter.post("/new", addNewCategory);
categoryRouter.get("/", getCategory);
