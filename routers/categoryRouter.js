import { Router } from "express";
import {
  addNewCategory,
  deleteCategory,
  editSelectedCategory,
  getCategory,
  showEditCategoryForm,
} from "../controllers/getCategory.js";
import { addNewCategoryForm } from "../controllers/addNewCategory.js";

export const categoryRouter = Router({ mergeParams: true });

categoryRouter.post("/delete/:id", deleteCategory);
categoryRouter.get("/edit/:id", showEditCategoryForm);
categoryRouter.post("/edit/:id", editSelectedCategory);
categoryRouter.get("/new", addNewCategoryForm);
categoryRouter.post("/new", addNewCategory);
categoryRouter.get("/", getCategory);
