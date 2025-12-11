import { invoiceService } from "../services/invoiceService.js";

/**
 * Analytics Service
 * Provides analytics and reporting for invoices
 */
export const analyticsService = {
  /**
   * Get total revenue
   */
  getTotalRevenue: async () => {
    const invoices = await invoiceService.getAllInvoices();
    return invoices.reduce((sum, inv) => sum + inv.total, 0);
  },

  /**
   * Get average invoice value
   */
  getAverageInvoiceValue: async () => {
    const invoices = await invoiceService.getAllInvoices();
    if (invoices.length === 0) return 0;
    const total = invoices.reduce((sum, inv) => sum + inv.total, 0);
    return total / invoices.length;
  },

  /**
   * Get total number of invoices
   */
  getTotalInvoices: async () => {
    const invoices = await invoiceService.getAllInvoices();
    return invoices.length;
  },

  /**
   * Get total items sold
   */
  getTotalItems: async () => {
    const invoices = await invoiceService.getAllInvoices();
    return invoices.reduce((sum, inv) => {
      return (
        sum + inv.items.reduce((itemSum, item) => itemSum + item.quantity, 0)
      );
    }, 0);
  },

  /**
   * Get invoices by month
   */
  getInvoicesByMonth: async (year, month) => {
    const invoices = await invoiceService.getAllInvoices();
    return invoices.filter((inv) => {
      const date = new Date(inv.invoiceDate);
      return date.getFullYear() === year && date.getMonth() + 1 === month;
    });
  },

  /**
   * Get revenue by month
   */
  getRevenueByMonth: async (year, month) => {
    const invoices = await analyticsService.getInvoicesByMonth(year, month);
    return invoices.reduce((sum, inv) => sum + inv.total, 0);
  },

  /**
   * Get top customers
   */
  getTopCustomers: async (limit = 10) => {
    const invoices = await invoiceService.getAllInvoices();
    const customerMap = {};

    invoices.forEach((inv) => {
      if (!customerMap[inv.customerName]) {
        customerMap[inv.customerName] = {
          name: inv.customerName,
          email: inv.customerEmail,
          totalAmount: 0,
          invoiceCount: 0,
        };
      }
      customerMap[inv.customerName].totalAmount += inv.total;
      customerMap[inv.customerName].invoiceCount += 1;
    });

    return Object.values(customerMap)
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, limit);
  },

  /**
   * Get most common items
   */
  getMostCommonItems: async (limit = 10) => {
    const invoices = await invoiceService.getAllInvoices();
    const itemMap = {};

    invoices.forEach((inv) => {
      inv.items.forEach((item) => {
        if (!itemMap[item.description]) {
          itemMap[item.description] = {
            description: item.description,
            count: 0,
            totalQuantity: 0,
            totalRevenue: 0,
          };
        }
        itemMap[item.description].count += 1;
        itemMap[item.description].totalQuantity += item.quantity;
        itemMap[item.description].totalRevenue +=
          item.total || item.quantity * item.unitPrice;
      });
    });

    return Object.values(itemMap)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  },

  /**
   * Generate summary report
   */
  generateSummaryReport: async () => {
    const totalRevenue = await analyticsService.getTotalRevenue();
    const totalInvoices = await analyticsService.getTotalInvoices();
    const totalItems = await analyticsService.getTotalItems();
    const avgInvoiceValue = await analyticsService.getAverageInvoiceValue();
    const topCustomers = await analyticsService.getTopCustomers(5);

    return {
      summary: {
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        totalInvoices,
        totalItemsSold: totalItems,
        averageInvoiceValue: parseFloat(avgInvoiceValue.toFixed(2)),
      },
      topCustomers,
      generatedAt: new Date().toISOString(),
    };
  },
};
