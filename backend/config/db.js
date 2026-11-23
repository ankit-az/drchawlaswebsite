import pg from "pg";

// .env is loaded once in server.js ("dotenv/config"), not here.

const REQUIRED_VARS = ["DB_USER", "DB_HOST", "DB_NAME", "DB_PASSWORD", "DB_PORT"];
const missing = REQUIRED_VARS.filter((key) => !process.env[key]);

if (missing.length) {
  console.error(
    `Missing database settings in backend/.env: ${missing.join(", ")}\n` +
      "See backend/.env.example for the full list."
  );
  process.exit(1);
}

const { Pool } = pg;
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

export default pool;
