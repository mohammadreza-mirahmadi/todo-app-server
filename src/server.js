import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
// Since we're using ES modules, we need to determine the __dirname and __filename manually to load the .env file correctly. This is necessary because __dirname and __filename are not available in ES modules by default.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

// Connect to the database and start the server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1); // If the database connection fails, exit the process with an error code
  });
