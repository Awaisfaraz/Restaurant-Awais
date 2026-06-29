// backend/database/dbConnection.js
const mongoose = require("mongoose");
require("dotenv").config();

const dbConnection = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      console.error("❌ MONGODB_URI is not defined in .env file");
      console.error("💡 Please check your .env file in the backend folder");
      process.exit(1);
    }

    console.log("📡 Connecting to MongoDB Atlas...");
    console.log(`🔗 Using: ${mongoURI.replace(/:[^:@]*@/, ":****@")}`); // Hide password

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB Atlas successfully!");
    console.log(`📦 Database: ${mongoose.connection.db.databaseName}`);
    console.log(`🔗 Host: ${mongoose.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    console.error("💡 Troubleshooting tips:");
    console.error("   1. Check your internet connection");
    console.error("   2. Verify your Atlas cluster is active");
    console.error(
      "   3. Make sure your IP is whitelisted in Atlas Network Access",
    );
    console.error("   4. Check username and password in connection string");
    console.error(
      "   5. Make sure the database user has read/write permissions",
    );
    process.exit(1);
  }
};

// Handle connection events
mongoose.connection.on("connected", () => {
  console.log("✅ MongoDB connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("⚠️ MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ MongoDB error:", err.message);
});

module.exports = dbConnection;
