// Logging utilities
const logger = {
  log: (message) => {
    console.log(`📝 [${new Date().toLocaleTimeString()}] ${message}`);
  },
  error: (message) => {
    console.error(`❌ [${new Date().toLocaleTimeString()}] ERROR: ${message}`);
  },
  success: (message) => {
    console.log(`✅ [${new Date().toLocaleTimeString()}] ${message}`);
  },
  warn: (message) => {
    console.warn(`⚠️  [${new Date().toLocaleTimeString()}] WARNING: ${message}`);
  },
  info: (message) => {
    console.info(`ℹ️  [${new Date().toLocaleTimeString()}] ${message}`);
  }
};

module.exports = logger;
