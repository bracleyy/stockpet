import "dotenv/config";
import { pool } from "./pool.js";
import bcrypt from "bcrypt";

async function seed() {
    await pool.query(`
        TRUNCATE products, customers, suppliers, users, categories CASCADE
      `);
  await pool.query(`
  INSERT INTO categories (name) VALUES
    ('Croquettes'),
    ('Jouets'),
    ('Accessoires'),
    ('Hygiène'),
    ('Aquariophilie')
`);
const passwordHash = await bcrypt.hash("password123", 10);
await pool.query(
  `INSERT INTO users (email, password_hash, full_name, role) VALUES
    ('admin@stockpet.local', $1, 'Karim Admin', 'admin'),
    ('manager@stockpet.local', $1, 'Sara Manager', 'manager'),
    ('seller@stockpet.local', $1, 'Youssef Seller', 'seller')`,
  [passwordHash],
);
  
  await pool.query(`
    INSERT INTO suppliers (name, phone, email) VALUES
      ('PetFood Maroc', '0522000001', 'contact@petfood.ma'),
      ('Animaux Plus', '0522000002', 'cmd@animauxplus.ma'),
      ('AquaCasa', '0522000003', 'hello@aquacasa.ma'),
      ('ZooDistri', '0522000004', 'cmd@zoodistri.ma')
  `);
  await pool.query(`
    INSERT INTO customers (full_name, phone, email) VALUES
      ('Fatima Zahra', '0611000001', 'fatima@example.com'),
      ('Omar Benali', '0611000002', 'omar@example.com'),
      ('Sara Idrissi', '0611000003', NULL)
  `);
  await pool.query(`
    INSERT INTO products (sku, name, category_id, purchase_price_cents, sale_price_cents, low_stock_threshold, expiry_date) VALUES
      ('CRO-001', 'Croquettes chien adulte 10kg', (SELECT id FROM categories WHERE name = 'Croquettes'), 18000, 24900, 5, '2027-06-01'),
      ('CRO-002', 'Croquettes chat stérilisé 2kg', (SELECT id FROM categories WHERE name = 'Croquettes'), 6500, 9900, 8, '2027-03-15'),
      ('CRO-003', 'Croquettes chiot 3kg', (SELECT id FROM categories WHERE name = 'Croquettes'), 7200, 10900, 6, '2027-04-20'),
      ('CRO-004', 'Croquettes chaton 1.5kg', (SELECT id FROM categories WHERE name = 'Croquettes'), 5800, 8900, 6, '2027-02-10'),
      ('CRO-005', 'Croquettes senior chien 8kg', (SELECT id FROM categories WHERE name = 'Croquettes'), 16000, 22900, 4, '2027-05-01'),
      ('CRO-006', 'Pâtée chat saumon 12x85g', (SELECT id FROM categories WHERE name = 'Croquettes'), 4500, 6900, 10, '2026-12-01'),
      ('JOU-001', 'Balle caoutchouc chien', (SELECT id FROM categories WHERE name = 'Jouets'), 800, 1500, 15, NULL),
      ('JOU-002', 'Souris en peluche chat', (SELECT id FROM categories WHERE name = 'Jouets'), 300, 700, 20, NULL),
      ('JOU-003', 'Corde à mâcher', (SELECT id FROM categories WHERE name = 'Jouets'), 600, 1200, 12, NULL),
      ('JOU-004', 'Arbre à chat petit', (SELECT id FROM categories WHERE name = 'Jouets'), 12000, 19900, 3, NULL),
      ('JOU-005', 'Frisbee souple', (SELECT id FROM categories WHERE name = 'Jouets'), 900, 1600, 10, NULL),
      ('JOU-006', 'Tunnel de jeu chat', (SELECT id FROM categories WHERE name = 'Jouets'), 2500, 4500, 5, NULL),
      ('ACC-001', 'Laisse nylon 1.5m', (SELECT id FROM categories WHERE name = 'Accessoires'), 1500, 2900, 10, NULL),
      ('ACC-002', 'Collier réglable chat', (SELECT id FROM categories WHERE name = 'Accessoires'), 700, 1400, 15, NULL),
      ('ACC-003', 'Gamelle inox double', (SELECT id FROM categories WHERE name = 'Accessoires'), 2200, 3900, 8, NULL),
      ('ACC-004', 'Panier chien M', (SELECT id FROM categories WHERE name = 'Accessoires'), 8000, 12900, 4, NULL),
      ('ACC-005', 'Transport chat plastique', (SELECT id FROM categories WHERE name = 'Accessoires'), 9500, 14900, 3, NULL),
      ('ACC-006', 'Harnais chien L', (SELECT id FROM categories WHERE name = 'Accessoires'), 2800, 4900, 6, NULL),
      ('HYG-001', 'Litière agglomérante 10L', (SELECT id FROM categories WHERE name = 'Hygiène'), 3500, 5900, 10, NULL),
      ('HYG-002', 'Shampoing chien 250ml', (SELECT id FROM categories WHERE name = 'Hygiène'), 1800, 3200, 8, '2028-01-01'),
      ('HYG-003', 'Sacs déjections x100', (SELECT id FROM categories WHERE name = 'Hygiène'), 900, 1800, 20, NULL),
      ('HYG-004', 'Brosse démêlante', (SELECT id FROM categories WHERE name = 'Hygiène'), 1200, 2500, 10, NULL),
      ('HYG-005', 'Coupe-griffes', (SELECT id FROM categories WHERE name = 'Hygiène'), 1000, 2200, 8, NULL),
      ('HYG-006', 'Dents stick chien x7', (SELECT id FROM categories WHERE name = 'Hygiène'), 1500, 2800, 12, '2027-08-01'),
      ('AQU-001', 'Nourriture poissons flocons 100g', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 800, 1500, 15, '2027-09-01'),
      ('AQU-002', 'Aquarium 60L starter', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 25000, 39900, 2, NULL),
      ('AQU-003', 'Filtre interne 600L/h', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 4500, 7900, 5, NULL),
      ('AQU-004', 'Thermomètre digital', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 1200, 2400, 8, NULL),
      ('AQU-005', 'Conditionneur d''eau 500ml', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 1800, 3200, 10, '2028-03-01'),
      ('AQU-006', 'Plante artificielle M', (SELECT id FROM categories WHERE name = 'Aquariophilie'), 900, 1900, 12, NULL)
  `);
  console.log("seed ok");
  await pool.end();
}

seed().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});