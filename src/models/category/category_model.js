import pool from "../../config/connection.js";

export async function createCategoryModel(id, categoryname) {
  const { rows } = await pool.query(`
    INSERT INTO categories(user_id, category_name)
    VALUES($1, $2)
    RETURNING category_id, category_name, created_at
    `, [id, categoryname]);
  return rows[0];
}

export async function listCategory(id) {
  const { rows } = await pool.query(`
    SELECT category_id, category_name, created_at FROM categories
    WHERE user_id = $1
    ORDER BY category_id
  `, [id]);
  return rows;
}