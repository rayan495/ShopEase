import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);
let _db;

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected successfully to MongoDB");
    _db = client.db(); 
  } catch (err) {
    console.error("Connection error:", err);
    throw err;
  }
}

function getDb() {
  if (!_db) {
    throw new Error("Database not initialized!");
  }
  return _db;
}

export { connectDB, getDb };
