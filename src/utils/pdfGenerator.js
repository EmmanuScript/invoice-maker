import PDFDocument from "pdfkit";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * PDF Generator Utility
 * Generates professional PDF invoices
 */
export const pdfGenerator = {
  /**
   * Ensure invoices directory exists
   */
  ensureInvoicesDir: async () => {
    const invoicesDir = path.join(__dirname, "..", "..", "invoices");
    try {
      await fs.access(invoicesDir);
    } catch {
      await fs.mkdir(invoicesDir, { recursive: true });
    }
  },

  /**
   * Generate PDF invoice
   */
  generatePDF: async (invoiceData) => {
    await pdfGenerator.ensureInvoicesDir();

    return new Promise((resolve, reject) => {
      try {
        const fileName = `invoice-${invoiceData.invoiceNumber}.pdf`;
        const filePath = path.join(__dirname, "..", "..", "invoices", fileName);

        const doc = new PDFDocument({
          margin: 50,
          size: "A4",
        });

        const stream = fs.createWriteStream(filePath);
        doc.pipe(stream);

        // Header
        doc.fontSize(28).font("Helvetica-Bold").text("INVOICE", 50, 50);

        // Company Info (left side)
        doc
          .fontSize(10)
          .font("Helvetica")
          .text("Invoice Maker Company", 50, 100)
          .text("123 Business Street", 50, 115)
          .text("Business City, BC 12345", 50, 130)
          .text("contact@invoicemaker.com", 50, 145)
          .text("(555) 123-4567", 50, 160);

        // Invoice details (right side)
        const rightX = 400;
        doc
          .fontSize(10)
          .font("Helvetica-Bold")
          .text("Invoice Number:", rightX, 100)
          .font("Helvetica")
          .text(invoiceData.invoiceNumber, rightX + 120, 100)
          .font("Helvetica-Bold")
          .text("Invoice Date:", rightX, 125)
          .font("Helvetica")
          .text(invoiceData.invoiceDate, rightX + 120, 125)
          .font("Helvetica-Bold")
          .text("Invoice ID:", rightX, 150)
          .font("Helvetica")
          .text(invoiceData.id, rightX + 120, 150);

        // Bill To section
        doc
          .fontSize(12)
          .font("Helvetica-Bold")
          .text("BILL TO:", 50, 210)
          .fontSize(10)
          .font("Helvetica")
          .text(invoiceData.customerName, 50, 230)
          .text(invoiceData.customerEmail || "", 50, 245);

        // Divider line
        doc.moveTo(50, 270).lineTo(550, 270).stroke();

        // Table header
        const tableTop = 280;
        const tableLeft = 50;
        const colWidths = {
          description: 250,
          quantity: 80,
          unitPrice: 90,
          total: 80,
        };

        doc
          .fontSize(11)
          .font("Helvetica-Bold")
          .text("Description", tableLeft, tableTop)
          .text("Quantity", tableLeft + colWidths.description, tableTop)
          .text(
            "Unit Price",
            tableLeft + colWidths.description + colWidths.quantity,
            tableTop
          )
          .text(
            "Total",
            tableLeft +
              colWidths.description +
              colWidths.quantity +
              colWidths.unitPrice,
            tableTop
          );

        // Divider line
        doc
          .moveTo(50, tableTop + 20)
          .lineTo(550, tableTop + 20)
          .stroke();

        // Table content (items)
        let yPosition = tableTop + 35;
        const lineHeight = 25;

        invoiceData.items.forEach((item, index) => {
          const itemTotal = (item.quantity * item.unitPrice).toFixed(2);

          doc
            .fontSize(10)
            .font("Helvetica")
            .text(item.description, tableLeft, yPosition, {
              width: colWidths.description - 10,
              ellipsis: true,
            })
            .text(
              item.quantity.toString(),
              tableLeft + colWidths.description,
              yPosition
            )
            .text(
              `$${item.unitPrice.toFixed(2)}`,
              tableLeft + colWidths.description + colWidths.quantity,
              yPosition
            )
            .text(
              `$${itemTotal}`,
              tableLeft +
                colWidths.description +
                colWidths.quantity +
                colWidths.unitPrice,
              yPosition
            );

          yPosition += lineHeight;
        });

        // Divider line before totals
        doc.moveTo(50, yPosition).lineTo(550, yPosition).stroke();

        // Calculate totals
        const subtotal = invoiceData.items.reduce(
          (sum, item) => sum + item.quantity * item.unitPrice,
          0
        );
        const tax = subtotal * 0.1; // 10% tax
        const total = subtotal + tax;

        // Totals section
        yPosition += 15;
        const totalsX = 400;

        doc
          .fontSize(10)
          .font("Helvetica")
          .text("Subtotal:", totalsX, yPosition)
          .text(`$${subtotal.toFixed(2)}`, totalsX + 150, yPosition)
          .text("Tax (10%):", totalsX, yPosition + 20)
          .text(`$${tax.toFixed(2)}`, totalsX + 150, yPosition + 20)
          .font("Helvetica-Bold")
          .fontSize(12)
          .text("TOTAL:", totalsX, yPosition + 45)
          .text(`$${total.toFixed(2)}`, totalsX + 150, yPosition + 45);

        // Footer
        doc
          .fontSize(8)
          .font("Helvetica")
          .text("Thank you for your business!", 50, 750, {
            align: "center",
          })
          .text("Generated on " + new Date().toLocaleString(), 50, 765, {
            align: "center",
          });

        // Finalize PDF
        doc.end();

        stream.on("finish", () => {
          resolve(filePath);
        });

        stream.on("error", (error) => {
          reject(new Error(`Failed to write PDF: ${error.message}`));
        });
      } catch (error) {
        reject(new Error(`PDF generation failed: ${error.message}`));
      }
    });
  },

  /**
   * Delete invoice PDF
   */
  deletePDF: async (invoiceNumber) => {
    try {
      const fileName = `invoice-${invoiceNumber}.pdf`;
      const filePath = path.join(__dirname, "..", "..", "invoices", fileName);
      await fs.unlink(filePath);
      return true;
    } catch (error) {
      console.error("Error deleting PDF:", error);
      return false;
    }
  },

  /**
   * Get invoice PDF path
   */
  getPDFPath: (invoiceNumber) => {
    const fileName = `invoice-${invoiceNumber}.pdf`;
    return path.join(__dirname, "..", "..", "invoices", fileName);
  },
};
