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
    SELECT name
    FROM category
    `,
  );
  return rows;
};
