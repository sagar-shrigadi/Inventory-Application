import {
  getAllProducts,
  getProductById,
  getProductsByCategory,
} from "../db/queries.js";

export const getProducts = async (req, res) => {
  if (req.query.category) {
    const { category } = req.query;
    const products = await getProductsByCategory(category);
    // console.log(products);
    res.render("products", {
      title: "Inventory Application",
      h1: `Products From Category ${category} `,
      products,
    });
  } else {
    const products = await getAllProducts();
    // console.log(products);
    res.render("products", {
      title: "Inventory Application",
      h1: "Products",
      products,
    });
  }
};

export const getSelectProduct = async (req, res) => {
  const { id } = req.params;

  const product = await getProductById(Number(id));
  console.log(product);
  res.render("product", {
    title: "Inventory Application",
    prod: product,
  });
};
