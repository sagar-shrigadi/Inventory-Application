import { Router } from "express";
import {
  addNewCategory,
  addNewCategoryForm,
  deleteCategory,
  editSelectedCategory,
  getCategory,
  showEditCategoryForm,
} from "../controllers/getCategory.js";

export const categoryRouter = Router({ mergeParams: true });

categoryRouter.post("/delete/:id", deleteCategory);
categoryRouter.get("/edit/:id", showEditCategoryForm);
categoryRouter.post("/edit/:id", editSelectedCategory);
categoryRouter.get("/new", addNewCategoryForm);
categoryRouter.post("/new", addNewCategory);
categoryRouter.get("/", getCategory);
