import { Router } from "express";
import { getProducts, getSelectProduct } from "../controllers/getProducts.js";

export const productsRouter = Router({ mergeParams: true });

productsRouter.get("/", getProducts);
productsRouter.get("/:id", getSelectProduct);
