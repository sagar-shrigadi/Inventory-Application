import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS category (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
name TEXT NOT NULL,
price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
qty INTEGER NOT NULL CHECK (qty >= 0), 
categoryId INTEGER NOT NULL REFERENCES category(id)
);


INSERT INTO category (name)
VALUES 
('Bakery'),
('Beverage'),
('Dairy'),
('Fruit'),
('Snack'),
('Vegetable'),
('Unassigned');

INSERT INTO products (name, price, qty, categoryId)
VALUES 
  ('Bread', 2.50, 70, 1),
  ('Tea', 4.99, 90, 2),
  ('Coffee', 7.99, 100, 2),
  ('Butter', 2.99, 70, 3),
  ('Cheese', 2.50, 40, 3),
  ('Avocado', 1.50, 60, 4),
  ('Watermelon', 6.50, 25, 4),
  ('Chocolate', 3.99, 270, 5),
  ('Cookies', 2.20, 85, 5),
  ('Lettuce', 0.75, 35, 6),
  ('Potato', 0.29, 170, 6),
  ('Carrot', 0.50, 90, 6),
  ('Croissant', 3.25, 40, 1),
  ('Orange Juice', 3.50, 55, 2),
  ('Greek Yogurt', 1.20, 120, 3),
  ('Blueberries', 4.00, 30, 4),
  ('Potato Chips', 1.80, 200, 5),
  ('Bell Pepper', 1.10, 80, 6),
  ('Spinach', 2.00, 45, 6),
  ('Reusable Bag', 0.99, 500, 7);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2],
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
