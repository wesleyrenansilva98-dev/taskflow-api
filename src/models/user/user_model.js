import pool from "../../config/connection.js";

export async function createUserModel(name, email, passwordHash) {
  await pool.query(
   `
    INSERT INTO users(username, email, password)
    VALUES($1, $2, $3)
   `, [name, email, passwordHash]
  );
}