import pool from "../config/database.js";


function getUserById(userId: number) {
  return pool.query("SELECT * FROM users WHERE id = ?", [userId]);
}

function createUser(name: string, email: string) {
  return pool.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);
}

export { getUserById, createUser };
