import fs from "fs/promises";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INVOICES_DB_PATH = path.join(
  __dirname,
  "..",
  "..",
  "data",
  "invoices.json"
);

/**
 * Invoice Service
 * Handles invoice data persistence and retrieval
 */
export const invoiceService = {
  /**
   * Ensure data directory exists
   */
  ensureDataDir: async () => {
    const dataDir = path.join(__dirname, "..", "..", "data");
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
    }
  },

  /**
   * Initialize invoices database file
   */
  initializeDatabase: async () => {
    await invoiceService.ensureDataDir();
    try {
      await fs.access(INVOICES_DB_PATH);
    } catch {
      await fs.writeFile(INVOICES_DB_PATH, JSON.stringify([], null, 2));
    }
  },

  /**
   * Load all invoices from storage
   */
  loadInvoices: async () => {
    try {
      await invoiceService.initializeDatabase();
      const data = await fs.readFile(INVOICES_DB_PATH, "utf-8");
      return JSON.parse(data) || [];
    } catch (error) {
      console.error("Error loading invoices:", error);
      return [];
    }
  },

  /**
   * Save invoice to storage
   */
  saveInvoices: async (invoices) => {
    await invoiceService.ensureDataDir();
    await fs.writeFile(INVOICES_DB_PATH, JSON.stringify(invoices, null, 2));
  },

  /**
   * Create and save a new invoice
   */
  saveInvoice: async (invoiceData) => {
    const invoices = await invoiceService.loadInvoices();

    const invoice = {
      id: uuidv4(),
      ...invoiceData,
      createdAt: new Date().toISOString(),
      total: invoiceData.items.reduce((sum, item) => {
        return sum + item.quantity * item.unitPrice;
      }, 0),
    };

    invoices.push(invoice);
    await invoiceService.saveInvoices(invoices);

    return invoice;
  },

  /**
   * Get invoice by ID
   */
  getInvoiceById: async (invoiceId) => {
    const invoices = await invoiceService.loadInvoices();
    return invoices.find((inv) => inv.id === invoiceId) || null;
  },

  /**
   * Get all invoices
   */
  getAllInvoices: async () => {
    return await invoiceService.loadInvoices();
  },

  /**
   * Update invoice by ID
   */
  updateInvoice: async (invoiceId, updates) => {
    const invoices = await invoiceService.loadInvoices();
    const index = invoices.findIndex((inv) => inv.id === invoiceId);

    if (index === -1) {
      return null;
    }

    invoices[index] = {
      ...invoices[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await invoiceService.saveInvoices(invoices);
    return invoices[index];
  },

  /**
   * Delete invoice by ID
   */
  deleteInvoice: async (invoiceId) => {
    const invoices = await invoiceService.loadInvoices();
    const initialLength = invoices.length;
    const filtered = invoices.filter((inv) => inv.id !== invoiceId);

    if (filtered.length === initialLength) {
      return false;
    }

    await invoiceService.saveInvoices(filtered);
    return true;
  },

  /**
   * Get invoices by customer name
   */
  getInvoicesByCustomer: async (customerName) => {
    const invoices = await invoiceService.loadInvoices();
    return invoices.filter((inv) =>
      inv.customerName.toLowerCase().includes(customerName.toLowerCase())
    );
  },

  /**
   * Calculate total revenue from all invoices
   */
  getTotalRevenue: async () => {
    const invoices = await invoiceService.loadInvoices();
    return invoices.reduce((sum, inv) => sum + inv.total, 0);
  },

  /**
   * Get invoices within date range
   */
  getInvoicesByDateRange: async (startDate, endDate) => {
    const invoices = await invoiceService.loadInvoices();
    const start = new Date(startDate);
    const end = new Date(endDate);

    return invoices.filter((inv) => {
      const invDate = new Date(inv.invoiceDate);
      return invDate >= start && invDate <= end;
    });
  },
};
