import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// .env lives in the project root, no matter where the server is started from
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const config = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key",
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/Portfolio",
  // Hardcoded admin account (created in MongoDB when the server starts)
  adminName: process.env.ADMIN_NAME || "Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@portfolio.com",
  adminPassword: process.env.ADMIN_PASSWORD || "admin123",
};

export default config;
