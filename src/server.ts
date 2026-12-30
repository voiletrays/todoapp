import app from "./app.js";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

const port = 3010;

const dbConfig = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

async function initializeDatabase() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log("Connected to the MySQL database.");
    await connection.end();
  } catch (error) {
    console.error("Error connecting to the MySQL database:", error);
    process.exit(1);
  }
}

initializeDatabase();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
