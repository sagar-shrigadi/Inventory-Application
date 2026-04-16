import { Router } from "express";
import {
  addNewProduct,
  deleteSelectProduct,
  editSelectedProduct,
  getProducts,
  getSearchedProduct,
  getSelectProduct,
  showEditProductForm,
} from "../controllers/getProducts.js";
import { addNewProdForm } from "../controllers/addNewProduct.js";

export const productsRouter = Router({ mergeParams: true });

productsRouter.post("/delete/:id", deleteSelectProduct);
productsRouter.get("/edit/:id", showEditProductForm);
productsRouter.post("/edit/:id", editSelectedProduct);
productsRouter.get("/search", getSearchedProduct);
productsRouter.get("/new", addNewProdForm);
productsRouter.post("/new", addNewProduct);
productsRouter.get("/:id", getSelectProduct);
productsRouter.get("/", getProducts);
