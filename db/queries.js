import { pool } from "./pool.js";

export const getAllProducts = async () => {
  const { rows } = await pool.query(
    `SELECT products.id, products.name AS pname, products.price, products.qty, category.name AS cname 
    FROM products INNER JOIN category ON products.categoryId = category.id`,
  );
  return rows;
};

export const getProductById = async (id) => {
  const { rows } = await pool.query(
    `SELECT products.id, products.name AS pname, products.price, products.qty, category.name AS cname
    FROM products INNER JOIN category ON products.categoryId = category.id 
    WHERE products.id = ($1)`,
    [id],
  );
  return rows;
};

export const getCategoryById = async (id) => {
  const { rows } = await pool.query(
    `SELECT *
    FROM category
    WHERE id = $1`,
    [id],
  );
  return rows;
};

export const getProductsByCategory = async (name) => {
  const { rows } = await pool.query(
    `SELECT products.id, products.name AS pname, products.price, products.qty, category.name AS cname
    FROM products INNER JOIN category ON products.categoryId = category.id 
    WHERE category.name = ($1)`,
    [name],
  );
  return rows;
};

export const getAllCategories = async () => {
  const { rows } = await pool.query(
    `
    SELECT *
    FROM category
    `,
  );
  return rows;
};

export const insertProduct = async (pname, price, qty, category) => {
  await pool.query(
    `INSERT INTO products (name, price, qty, categoryId)
    VALUES ($1, $2, $3, $4)`,
    [pname, price, qty, category],
  );
};

export const insertCategory = async (cname) => {
  await pool.query(
    `INSERT INTO category (name)
    VALUES ($1)`,
    [cname],
  );
};

export const searchProduct = async (pname) => {
  const searchParams = `%${pname}%`;
  const { rows } = await pool.query(
    `SELECT products.id, products.name AS pname, products.price, products.qty, category.name AS cname
    FROM products INNER JOIN category 
    ON products.categoryId = category.id
    WHERE products.name LIKE $1`,
    [searchParams],
  );
  return rows;
};

export const updateProduct = async (id, pname, price, qty, category) => {
  await pool.query(
    `UPDATE products
    SET name = $1, price = $2, qty = $3, categoryId= $4
    WHERE id = $5`,
    [pname, price, qty, category, id],
  );
};

export const updateCategory = async (id, cname) => {
  await pool.query(
    `UPDATE category 
    SET name = $1
    WHERE id = $2`,
    [cname, id],
  );
};
