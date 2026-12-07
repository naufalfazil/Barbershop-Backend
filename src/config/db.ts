
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "./schema";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

const caCertificate = process.env.DB_SSL_CA
    ? process.env.DB_SSL_CA.replace(/\\n/g, "\n")
    : fs.readFileSync(
        path.resolve(process.cwd(), "certificates/ca (2).pem"),
        "utf8"
    );

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        ca: caCertificate,
    },

    waitForConnections: true,
    connectionLimit: 10,
});

export const db = drizzle(pool, {
    schema,
    mode: "default",
});
