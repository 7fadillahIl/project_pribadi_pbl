import mysql from "mysql2/promise";

const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "rm_padang",
});

console.log("✅ Database connected successfully!");

export default db;
