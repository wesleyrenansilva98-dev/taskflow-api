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

export async function searchUser(id) {
  const { rows } = await pool.query(`
   SELECT username, email, created_at FROM users
   WHERE id = $1
  `, [id]);

  return rows[0];
}

export async function deleteUserModel(id) {
  await pool.query(`
    DELETE FROM users
    WHERE id = $1
    RETURNING id
  `, [id]);
}