import { Router } from "express";
import { get404 } from "../controllers/get404.js";

export const e404Router = Router({ mergeParams: true });

e404Router.get("/", get404);
