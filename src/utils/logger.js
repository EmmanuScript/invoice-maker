/**
 * Logger Utility
 * Centralized logging for the application
 */

export const logger = {
  /**
   * Log info level message
   */
  info: (message, data = {}) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, data);
  },

  /**
   * Log warning level message
   */
  warn: (message, data = {}) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, data);
  },

  /**
   * Log error level message
   */
  error: (message, error = {}) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
  },

  /**
   * Log debug level message
   */
  debug: (message, data = {}) => {
    if (process.env.DEBUG === "true") {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`, data);
    }
  },

  /**
   * Log request
   */
  request: (method, path, status = null) => {
    const statusText = status ? ` - ${status}` : "";
    logger.info(`${method} ${path}${statusText}`);
  },
};
