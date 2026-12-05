import pool from "../../config/connection.js";

export async function createSession(user_id, jti, expiresAt) {
  await pool.query(`
    INSERT INTO sessions(user_id, jti, expires_at)
    VALUES($1, $2, $3)
  `, [user_id, jti, expiresAt]);
}

export async function findBySession(userId, jti) {
  const { rows } = await pool.query(`
    SELECT id FROM sessions
    WHERE user_id = $1 AND jti = $2 AND     revoked = false AND expires_at > NOW()
    LIMIT 1
  `,   [userId, jti]);
  return rows[0] ?? null;
}

export async function revokedSession(user_id, jti) {
  await pool.query(`
    UPDATE sessions
    SET revoked = true
    WHERE user_id = $1 AND jti = $2
  `, [user_id, jti]);
}