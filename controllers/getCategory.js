import { body, matchedData, validationResult } from "express-validator";
import { getAllCategories, insertCategory } from "../db/queries.js";
import { alphaErr, emptyErr } from "./getProducts.js";

export const getCategory = async (req, res) => {
  const categories = await getAllCategories();
  // console.log(categories);
  res.render("categories", {
    title: "Inventory Application",
    categories,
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
