// backend/test-env.js
require("dotenv").config();

console.log("=== Testing .env file ===");
console.log("PORT:", process.env.PORT);
console.log("MONGODB_URI:", process.env.MONGODB_URI);
console.log("========================");

if (!process.env.MONGODB_URI) {
  console.log("❌ MONGODB_URI is NOT loaded!");
  console.log("💡 Make sure .env file exists in:", __dirname);
} else {
  console.log("✅ MONGODB_URI loaded successfully!");
}
