import { Pool } from "pg";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const crt = path.resolve(__dirname, "../../prod-ca-2021.crt")

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  connectionTimeoutMillis: 30000,
  idleTimeoutMillis: 20000,
  ssl: { 
    rejectUnauthorized: true,
    ca: fs.readFileSync(crt, "utf-8")
  }
});


pool.on('error', (err) => {
  console.error("correuum erro inesperado: ", err)
});

export default pool;