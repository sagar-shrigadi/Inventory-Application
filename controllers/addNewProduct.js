import { getAllCategories } from "../db/queries.js";

export const addNewProdForm = async (req, res) => {
  const categories = await getAllCategories();

  res.render("newProductForm", {
    title: "Inventory Application",
    h1: "Add New Product",
    categories,
  });
};
