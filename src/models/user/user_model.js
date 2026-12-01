import pool from "../../config/connection.js";

export async function createUserModel(name, email, passwordHash) {
  await pool.query(
   `
    INSERT INTO users(username, email, password)
    VALUES($1, $2, $3)
   `, [name, email, passwordHash]
  );
}

export async function findByUserEmail(email) {
  const { rows } = await pool.query(`
    SELECT password, id FROM users
    WHERE email = $1
  `, [email]);
  return rows[0];
}