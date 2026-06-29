// backend/server.js
const app = require('./app');
const dbConnection = require('./database/dbConnection');
require('dotenv').config();

const PORT = process.env.PORT || 4000;

// Connect to database
dbConnection();

// Start server
const server = app.listen(PORT, () => {
  console.log(`\n🚀 Server is running!`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/v1/reservation`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
  console.log(`\n📦 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});

// Handle SIGTERM
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received. Closing server...');
  server.close(() => {
    console.log('💤 Server closed.');
    process.exit(0);
  });
});