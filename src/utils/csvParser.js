import csv from "csv-parser";
import { Readable } from "stream";

/**
 * CSV Parser Utility
 * Parses CSV content and validates invoice items
 */
export const csvParser = {
  /**
   * Parse CSV content string
   * Expected columns: description (or name/item), quantity (or qty), unitPrice (or price/cost)
   */
  parseCSV: async (csvContent) => {
    return new Promise((resolve, reject) => {
      const items = [];
      const errors = [];

      const stream = Readable.from([csvContent]);

      stream
        .pipe(
          csv({
            mapHeaders: ({ header }) => header.trim().toLowerCase(),
          })
        )
        .on("data", (row, index) => {
          try {
            const rowNum = index + 2; // +2 because index starts at 0 and row 1 is header

            // Normalize column names
            const description =
              row.description ||
              row.item ||
              row.name ||
              row.product ||
              row.itemname ||
              null;
            const quantity =
              row.quantity || row.qty || row.amount || row.count || null;
            const unitPrice =
              row.unitprice ||
              row.price ||
              row.cost ||
              row.unit_price ||
              row.unitcost ||
              null;

            // Validate required fields
            if (!description) {
              errors.push(
                `Row ${rowNum}: Missing description/item/name column`
              );
              return;
            }

            const qty = parseFloat(quantity);
            if (isNaN(qty) || qty <= 0) {
              errors.push(
                `Row ${rowNum}: Invalid quantity "${quantity}". Must be a positive number.`
              );
              return;
            }

            const price = parseFloat(unitPrice);
            if (isNaN(price) || price < 0) {
              errors.push(
                `Row ${rowNum}: Invalid unitPrice "${unitPrice}". Must be a non-negative number.`
              );
              return;
            }

            items.push({
              description: description.toString().trim(),
              quantity: qty,
              unitPrice: price,
              total: qty * price,
            });
          } catch (error) {
            errors.push(`Row parsing error: ${error.message}`);
          }
        })
        .on("end", () => {
          if (errors.length > 0) {
            reject(new Error(`CSV Parsing Errors:\n${errors.join("\n")}`));
          } else if (items.length === 0) {
            reject(new Error("No valid items found in CSV file"));
          } else {
            resolve(items);
          }
        })
        .on("error", (error) => {
          reject(new Error(`CSV parsing failed: ${error.message}`));
        });
    });
  },

  /**
   * Validate items array
   */
  validateItems: (items) => {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Items must be a non-empty array");
    }

    const errors = [];
    items.forEach((item, index) => {
      if (!item.description || typeof item.description !== "string") {
        errors.push(`Item ${index + 1}: Invalid or missing description`);
      }
      if (typeof item.quantity !== "number" || item.quantity <= 0) {
        errors.push(`Item ${index + 1}: Quantity must be a positive number`);
      }
      if (typeof item.unitPrice !== "number" || item.unitPrice < 0) {
        errors.push(
          `Item ${index + 1}: Unit price must be a non-negative number`
        );
      }
    });

    if (errors.length > 0) {
      throw new Error(`Validation errors:\n${errors.join("\n")}`);
    }

    return true;
  },

  /**
   * Calculate invoice totals from items
   */
  calculateTotals: (items) => {
    csvParser.validateItems(items);

    const subtotal = items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
    };
  },
};
