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

export async function findByUserId(id) {
  const { rows } = await pool.query(`
    SELECT password FROM users
    WHERE id = $1
  `, [id]);
  return rows[0];
}

export async function updatePasswordModel(newPasswordUser, id) {
  await pool.query(`
    UPDATE users
    SET password = $1
    WHERE id = $2
  `, [newPasswordUser, id]);
}

export async function findByEmailUserId(id) {
  const { rows } = await pool.query(`
   SELECT email FROM users
   WHERE id = $1
  `, [id]);
  return rows[0];
}

export async function updateEmailModel(newEmail, id) {
  await pool.query(`
    UPDATE users
    SET email = $1
    WHERE id = $2
  `, [newEmail, id]);
}