import express from "express";
import { indexRouter } from "./routers/indexRouter.js";
import { productsRouter } from "./routers/productsRouter.js";
import { categoryRouter } from "./routers/categoryRouter.js";
import { e404Router } from "./routers/e404Router.js";

const app = express();

app.set("views", "views");
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/products", productsRouter);
app.use("/category", categoryRouter);
app.use("/", indexRouter);
app.use("/{*splat}", e404Router);

const PORT = process.env.PORT;
app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }
  console.log(`Server successfully running on port ${PORT}`);
});
