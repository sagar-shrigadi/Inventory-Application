import { body, matchedData, validationResult } from "express-validator";
import {
  deleteProductById,
  getAllCategories,
  getAllProducts,
  getProductById,
  getProductsByCategory,
  insertProduct,
  searchProduct,
  updateProduct,
} from "../db/queries.js";
import { pool } from "../db/pool.js";

export const getProducts = async (req, res) => {
  if (req.query.category) {
    const { category } = req.query;
    const products = await getProductsByCategory(category);
    // console.log(products);
    res.render("products", {
      title: "Inventory Application",
      h1: `${category} Products`,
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
  // console.log(product);
  res.render("product", {
    title: "Inventory Application",
    prod: product,
  });
};

export const addNewProdForm = async (req, res) => {
  const categories = await getAllCategories();

  res.render("newProductForm", {
    title: "Inventory Application",
    h1: "Add New Product",
    categories,
  });
};

export const emptyErr = `must not be empty!`;
export const alphaErr = `must only contain alphabet characters.`;
const lengthErr = `must be within 1 to 16 characters.`;
const gtFloat = `must be above $ 0.01.`;
const qtyErr = `must be an integer with minimum quantity of 1.`;

const validateAddProductInfo = [
  body("pname")
    .trim()
    .notEmpty()
    .withMessage(`Product Name ${emptyErr}`)
    .isAlpha()
    .withMessage(`Product Name ${alphaErr}`)
    .isLength({ min: 1, max: 16 })
    .withMessage(`Product Name ${lengthErr}`),
  body("price")
    .trim()
    .notEmpty()
    .withMessage(`Price ${emptyErr}`)
    .isFloat({ min: 0.01 })
    .withMessage(`Price ${gtFloat}`),
  body("qty")
    .trim()
    .notEmpty()
    .withMessage(`Quantity ${emptyErr}`)
    .isInt({ min: 1 })
    .withMessage(`Quantity ${qtyErr}`),
];

export const addNewProduct = [
  validateAddProductInfo,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const categories = await getAllCategories();
      return res.status(400).render("newProductForm", {
        title: "Inventory Application",
        h1: "Add New Product",
        errors: errors.array(),
        categories,
      });
    }
    const { pname, price, qty } = matchedData(req);
    const { category } = req.body;
    // console.log(category);

    await insertProduct(pname, price, qty, Number(category));
    res.redirect("/products");
  },
];

export const getSearchedProduct = async (req, res) => {
  const { pname } = req.query;
  // console.log(pname);
  const productsSearched = await searchProduct(pname);
  // console.log(productsSearched);
  res.render("products", {
    title: "Inventory Application",
    h1: "Searched Products",
    products: productsSearched,
  });
};

export const showEditProductForm = async (req, res) => {
  const { id } = req.params;

  const productToEdit = await getProductById(Number(id));
  // console.log(productToEdit);
  const categories = await getAllCategories();
  // console.log(categories);

  res.render("editProductForm", {
    title: "Inventory Application",
    h1: "Edit Product",
    prod: productToEdit,
    categories,
  });
};

export const editSelectedProduct = [
  validateAddProductInfo,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const { id } = req.params;

      const prod = await getProductById(Number(id));
      const categories = await getAllCategories();

      res.status(400).render("editProductForm", {
        title: "Inventory Application",
        h1: "Edit Product",
        errors: errors.array(),
        prod,
        categories,
      });
    }
    const { pname, price, qty } = matchedData(req);
    const { category } = req.body;
    const { id } = req.params;

    await updateProduct(Number(id), pname, price, qty, Number(category));
    res.redirect(`/products/${id}`);
  },
];

export const deleteSelectProduct = async (req, res) => {
  const { id } = req.params;
  await deleteProductById(Number(id));
  res.redirect("/products");
};
