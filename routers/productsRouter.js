import { Router } from "express";
import {
  addNewProduct,
  getProducts,
  getSearchedProduct,
  getSelectProduct,
} from "../controllers/getProducts.js";
import { addNewProdForm } from "../controllers/addNewProduct.js";

export const productsRouter = Router({ mergeParams: true });

productsRouter.get("/search", getSearchedProduct);
productsRouter.get("/new", addNewProdForm);
productsRouter.post("/new", addNewProduct);
productsRouter.get("/:id", getSelectProduct);
productsRouter.get("/", getProducts);
