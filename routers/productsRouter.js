import { Router } from "express";
import { getProducts } from "../controllers/getProducts.js";

export const productsRouter = Router({ mergeParams: true });

productsRouter.get("/", getProducts);
