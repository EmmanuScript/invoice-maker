/**
 * Date Utilities
 * Helper functions for date manipulation and formatting
 */

export const dateUtils = {
  /**
   * Get current date in YYYY-MM-DD format
   */
  getCurrentDateString: () => {
    return new Date().toISOString().split("T")[0];
  },

  /**
   * Format date to readable string
   */
  formatDate: (date, format = "YYYY-MM-DD") => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    if (format === "YYYY-MM-DD") return `${year}-${month}-${day}`;
    if (format === "DD/MM/YYYY") return `${day}/${month}/${year}`;
    if (format === "MM/DD/YYYY") return `${month}/${day}/${year}`;
    if (format === "longDate")
      return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

    return d.toString();
  },

  /**
   * Get date difference in days
   */
  getDateDifference: (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  },

  /**
   * Add days to date
   */
  addDays: (date, days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  },

  /**
   * Get first day of month
   */
  getFirstDayOfMonth: (year, month) => {
    return new Date(year, month - 1, 1).toISOString().split("T")[0];
  },

  /**
   * Get last day of month
   */
  getLastDayOfMonth: (year, month) => {
    return new Date(year, month, 0).toISOString().split("T")[0];
  },

  /**
   * Check if date is within range
   */
  isDateInRange: (date, startDate, endDate) => {
    const d = new Date(date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return d >= start && d <= end;
  },
};
