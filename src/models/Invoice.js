/**
 * Invoice Model
 * Defines the structure and validation for Invoice objects
 */
export class Invoice {
  constructor(data) {
    this.id = data.id;
    this.invoiceNumber = data.invoiceNumber;
    this.invoiceDate = data.invoiceDate;
    this.customerName = data.customerName;
    this.customerEmail = data.customerEmail || "";
    this.items = data.items || [];
    this.total = data.total || 0;
    this.subtotal = data.subtotal || 0;
    this.tax = data.tax || 0;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt || null;
  }

  /**
   * Validate invoice data
   */
  static validate(data) {
    const errors = [];

    if (!data.invoiceNumber) {
      errors.push("Invoice number is required");
    }

    if (!data.customerName) {
      errors.push("Customer name is required");
    }

    if (!Array.isArray(data.items) || data.items.length === 0) {
      errors.push("Items array is required and must not be empty");
    } else {
      data.items.forEach((item, index) => {
        if (!item.description) {
          errors.push(`Item ${index + 1}: Description is required`);
        }
        if (!item.quantity || item.quantity <= 0) {
          errors.push(`Item ${index + 1}: Quantity must be a positive number`);
        }
        if (item.unitPrice === undefined || item.unitPrice < 0) {
          errors.push(
            `Item ${index + 1}: Unit price must be a non-negative number`
          );
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors: errors,
    };
  }

  /**
   * Calculate totals
   */
  calculateTotals() {
    const subtotal = this.items.reduce((sum, item) => {
      return sum + item.quantity * item.unitPrice;
    }, 0);

    const tax = subtotal * 0.1; // 10% tax rate
    const total = subtotal + tax;

    this.subtotal = parseFloat(subtotal.toFixed(2));
    this.tax = parseFloat(tax.toFixed(2));
    this.total = parseFloat(total.toFixed(2));

    return {
      subtotal: this.subtotal,
      tax: this.tax,
      total: this.total,
    };
  }

  /**
   * Convert to JSON
   */
  toJSON() {
    return {
      id: this.id,
      invoiceNumber: this.invoiceNumber,
      invoiceDate: this.invoiceDate,
      customerName: this.customerName,
      customerEmail: this.customerEmail,
      items: this.items,
      subtotal: this.subtotal,
      tax: this.tax,
      total: this.total,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

/**
 * Invoice Item Model
 */
export class InvoiceItem {
  constructor(description, quantity, unitPrice) {
    this.description = description;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.total = quantity * unitPrice;
  }

  /**
   * Validate item data
   */
  static validate(item) {
    if (!item.description || typeof item.description !== "string") {
      return {
        isValid: false,
        error: "Description must be a non-empty string",
      };
    }

    if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
      return { isValid: false, error: "Quantity must be a positive number" };
    }

    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      return {
        isValid: false,
        error: "Unit price must be a non-negative number",
      };
    }

    return { isValid: true };
  }

  /**
   * Get total for this item
   */
  getTotal() {
    return parseFloat((this.quantity * this.unitPrice).toFixed(2));
  }

  /**
   * Convert to JSON
   */
  toJSON() {
    return {
      description: this.description,
      quantity: this.quantity,
      unitPrice: this.unitPrice,
      total: this.getTotal(),
    };
  }
}
