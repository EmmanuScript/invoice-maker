import { invoiceService } from "../services/invoiceService.js";
import { csvParser } from "../utils/csvParser.js";
import { pdfGenerator } from "../utils/pdfGenerator.js";
import fs from "fs/promises";
import path from "path";

/**
 * Invoice Controller
 * Handles all invoice-related HTTP requests
 */
export const invoiceController = {
  /**
   * Upload CSV file and process it
   */
  uploadCSV: async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      if (
        !req.file.mimetype.includes("csv") &&
        !req.file.originalname.endsWith(".csv")
      ) {
        await fs.unlink(req.file.path);
        return res.status(400).json({ error: "File must be a CSV file" });
      }

      const fileContent = await fs.readFile(req.file.path, "utf-8");
      await fs.unlink(req.file.path);

      const items = await csvParser.parseCSV(fileContent);

      if (!items || items.length === 0) {
        return res.status(400).json({ error: "CSV file is empty or invalid" });
      }

      res.json({
        success: true,
        message: "CSV file processed successfully",
        itemsCount: items.length,
        items: items,
      });
    } catch (error) {
      console.error("Error uploading CSV:", error);
      res
        .status(500)
        .json({ error: error.message || "Failed to process CSV file" });
    }
  },

  /**
   * Generate invoice PDF
   */
  generateInvoice: async (req, res) => {
    try {
      const { customerName, customerEmail, items, invoiceNumber, invoiceDate } =
        req.body;

      if (
        !customerName ||
        !items ||
        !Array.isArray(items) ||
        items.length === 0
      ) {
        return res.status(400).json({
          error: "Missing required fields: customerName and items array",
        });
      }

      // Validate items structure
      for (const item of items) {
        if (
          !item.description ||
          item.quantity === undefined ||
          item.unitPrice === undefined
        ) {
          return res.status(400).json({
            error: "Each item must have description, quantity, and unitPrice",
          });
        }
      }

      const invoiceData = {
        customerName,
        customerEmail,
        items,
        invoiceNumber: invoiceNumber || `INV-${Date.now()}`,
        invoiceDate: invoiceDate || new Date().toISOString().split("T")[0],
      };

      // Save invoice to database/storage
      const savedInvoice = await invoiceService.saveInvoice(invoiceData);

      // Generate PDF
      const pdfPath = await pdfGenerator.generatePDF(savedInvoice);

      // Send PDF file
      res.download(
        pdfPath,
        `invoice-${savedInvoice.invoiceNumber}.pdf`,
        (err) => {
          if (err) {
            console.error("Error downloading file:", err);
          }
        }
      );
    } catch (error) {
      console.error("Error generating invoice:", error);
      res
        .status(500)
        .json({ error: error.message || "Failed to generate invoice" });
    }
  },

  /**
   * Get a specific invoice by ID
   */
  getInvoice: async (req, res) => {
    try {
      const { invoiceId } = req.params;

      const invoice = await invoiceService.getInvoiceById(invoiceId);

      if (!invoice) {
        return res.status(404).json({ error: "Invoice not found" });
      }

      res.json(invoice);
    } catch (error) {
      console.error("Error retrieving invoice:", error);
      res
        .status(500)
        .json({ error: error.message || "Failed to retrieve invoice" });
    }
  },

  /**
   * Get all invoices
   */
  getAllInvoices: async (req, res) => {
    try {
      const invoices = await invoiceService.getAllInvoices();
      res.json({
        success: true,
        count: invoices.length,
        invoices: invoices,
      });
    } catch (error) {
      console.error("Error retrieving invoices:", error);
      res
        .status(500)
        .json({ error: error.message || "Failed to retrieve invoices" });
    }
  },

  /**
   * Delete an invoice by ID
   */
  deleteInvoice: async (req, res) => {
    try {
      const { invoiceId } = req.params;

      const deleted = await invoiceService.deleteInvoice(invoiceId);

      if (!deleted) {
        return res.status(404).json({ error: "Invoice not found" });
      }

      res.json({
        success: true,
        message: "Invoice deleted successfully",
      });
    } catch (error) {
      console.error("Error deleting invoice:", error);
      res
        .status(500)
        .json({ error: error.message || "Failed to delete invoice" });
    }
  },
};
