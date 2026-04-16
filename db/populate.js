import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS category (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
name TEXT NOT NULL,
price FLOAT(5) NOT NULL CHECK (price >= 0),
qty INTEGER NOT NULL CHECK (qty >= 0), 
categoryId INTEGER NOT NULL REFERENCES category(id)
);


INSERT INTO category (name)
VALUES 
('Bakery'),
('Beverages'),
('Dairy'),
('Fruit'),
('Snacks'),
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
  ('Carrot', 0.50, 90, 6);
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
