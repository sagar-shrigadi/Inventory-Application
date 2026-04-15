import { getAllCategories } from "../db/queries.js";

export const getCategory = async (req, res) => {
  const categories = await getAllCategories();
  // console.log(categories);
  res.render("categories", {
    title: "Inventory Application",
    categories,
  });
};
