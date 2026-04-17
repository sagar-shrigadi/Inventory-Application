import { body, matchedData, validationResult } from "express-validator";
import {
  deleteCategoryById,
  getAllCategories,
  getCategoryById,
  insertCategory,
  updateCategory,
  updateProductsToCategoryUnassigned,
} from "../db/queries.js";
import { alphaErr, emptyErr } from "./getProducts.js";

export const getCategory = async (req, res) => {
  const categories = await getAllCategories();
  // console.log(categories);
  res.render("categories", {
    title: "Inventory Application",
    categories,
  });
};

export const addNewCategoryForm = (req, res) => {
  res.render("newCategoryForm", {
    title: "Inventory Application",
    h1: "Add New Category",
  });
};

const validateAddCategoryInfo = [
  body("cname")
    .trim()
    .notEmpty()
    .withMessage(`Category Name ${emptyErr}`)
    .isAlpha()
    .withMessage(`Category Name ${alphaErr}`),
];

export const addNewCategory = [
  validateAddCategoryInfo,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).render("newCategoryForm", {
        title: "Inventory Application",
        h1: "Add New Category",
        errors: errors.array(),
      });
    }
    const { cname } = matchedData(req);
    await insertCategory(cname);
    res.redirect("/category");
  },
];

export const showEditCategoryForm = async (req, res) => {
  const { id } = req.params;
  const categoryToEdit = await getCategoryById(Number(id));
  // console.log(categoryToEdit);

  res.render("editCategoryForm", {
    title: "Inventory Application",
    h1: "Edit Category",
    cat: categoryToEdit,
  });
};

export const editSelectedCategory = [
  validateAddCategoryInfo,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const { id } = req.params;
      const categoryToEdit = await getCategoryById(Number(id));
      res.status(400).render("editCategoryForm", {
        title: "Inventory Application",
        h1: "Edit Category",
        errors: errors.array(),
        cat: categoryToEdit,
      });
    }
    const { cname } = matchedData(req);
    const { id } = req.params;
    await updateCategory(Number(id), cname);
    res.redirect("/category");
  },
];

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  await updateProductsToCategoryUnassigned(id);
  await deleteCategoryById(id);
  res.redirect("/category");
};
