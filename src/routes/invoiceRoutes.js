import express from "express";
import multer from "multer";
import { invoiceController } from "../controllers/invoiceController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

/**
 * POST /api/upload-csv
 * Uploads a CSV file and processes it to generate an invoice
 */
router.post(
  "/upload-csv",
  upload.single("csvFile"),
  invoiceController.uploadCSV
);

/**
 * POST /api/generate-invoice
 * Generates an invoice PDF from parsed invoice data
 */
router.post("/generate-invoice", invoiceController.generateInvoice);

/**
 * GET /api/invoices/:invoiceId
 * Retrieves an existing invoice by ID
 */
router.get("/invoices/:invoiceId", invoiceController.getInvoice);

/**
 * GET /api/invoices
 * Retrieves all generated invoices
 */
router.get("/invoices", invoiceController.getAllInvoices);

/**
 * DELETE /api/invoices/:invoiceId
 * Deletes an invoice by ID
 */
router.delete("/invoices/:invoiceId", invoiceController.deleteInvoice);

export default router;
