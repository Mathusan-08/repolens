import { Pool } from "pg";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
    path: fileURLToPath(new URL("../../../.env", import.meta.url))
});

const password = process.env.POSTGRES_PASSWORD;
if(!password) {
    throw new Error("POSTGRES_PASSWORD is missing");
}

const pool = new Pool({
    host: "127.0.0.1",
    port: 5432,
    database: "repolens",
    user: "repolens",
    password: password
});

export default pool;