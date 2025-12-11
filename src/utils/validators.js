/**
 * Validation Utilities
 * Common validation functions for the application
 */

export const validators = {
  /**
   * Validate email address
   */
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate phone number (basic)
   */
  isValidPhone: (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  },

  /**
   * Validate currency amount
   */
  isValidCurrency: (amount) => {
    return !isNaN(amount) && isFinite(amount) && amount >= 0;
  },

  /**
   * Validate date format
   */
  isValidDate: (dateString) => {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  },

  /**
   * Validate invoice number format
   */
  isValidInvoiceNumber: (invoiceNumber) => {
    return typeof invoiceNumber === "string" && invoiceNumber.length > 0;
  },

  /**
   * Validate customer name
   */
  isValidCustomerName: (name) => {
    return (
      typeof name === "string" && name.trim().length > 0 && name.length <= 255
    );
  },

  /**
   * Validate items array
   */
  isValidItemsArray: (items) => {
    if (!Array.isArray(items) || items.length === 0) {
      return false;
    }

    return items.every((item) => {
      return (
        typeof item.description === "string" &&
        item.description.trim().length > 0 &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0 &&
        Number.isFinite(item.unitPrice) &&
        item.unitPrice >= 0
      );
    });
  },

  /**
   * Sanitize string input
   */
  sanitizeString: (str) => {
    if (typeof str !== "string") return "";
    return str.trim().substring(0, 1000); // Limit to 1000 chars
  },

  /**
   * Sanitize email
   */
  sanitizeEmail: (email) => {
    const sanitized = validators.sanitizeString(email).toLowerCase();
    return sanitized.substring(0, 255);
  },

  /**
   * Round currency to 2 decimals
   */
  roundCurrency: (amount) => {
    return Math.round(amount * 100) / 100;
  },
};
