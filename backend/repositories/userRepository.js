import pool from "../config/db.js";

// All SQL for the users table lives here. Queries are parameterized
// ($1, $2, ...) so user input is never concatenated into SQL.

const PUBLIC_COLUMNS = "id, name, email, role, is_active, last_login_at, created_at";

// Includes password_hash: only for login checks, never send to the client.
export async function findByEmailWithPassword(email) {
  const { rows } = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}, password_hash FROM users WHERE email = $1`,
    [email]
  );
  return rows[0] || null;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function create({ name, email, passwordHash }) {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash]
  );
  return rows[0];
}

export async function updateLastLogin(id) {
  await pool.query(
    "UPDATE users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1",
    [id]
  );
}
