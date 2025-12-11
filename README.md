# Invoice Maker

A comprehensive invoice generator application built with Node.js and Express. This application allows users to upload CSV files containing invoice items and generate professional PDF invoices.

## Features

- **CSV Upload**: Parse CSV files with items, quantities, and prices
- **PDF Generation**: Generate professional PDF invoices with automatic calculations
- **Invoice Management**: Store, view, and delete invoices
- **Customer Tracking**: Save customer information with each invoice
- **Responsive Design**: Modern, mobile-friendly web interface
- **Data Validation**: Comprehensive validation for all inputs
- **RESTful API**: Clean API for invoice operations

## Project Structure

```
invoice-maker/
├── src/
│   ├── index.js                 # Main server file
│   ├── routes/
│   │   └── invoiceRoutes.js    # API route definitions
│   ├── controllers/
│   │   └── invoiceController.js # Request handlers
│   ├── services/
│   │   └── invoiceService.js   # Business logic and data persistence
│   ├── utils/
│   │   ├── csvParser.js        # CSV parsing and validation
│   │   ├── pdfGenerator.js     # PDF generation
│   │   └── errorHandler.js     # Error handling middleware
│   └── models/
│       └── Invoice.js           # Invoice data models
├── public/
│   ├── index.html              # Frontend HTML
│   ├── css/
│   │   └── styles.css          # Styling
│   └── js/
│       └── app.js              # Frontend JavaScript
├── data/
│   └── invoices.json           # Invoice database
├── invoices/                   # Generated PDF storage
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## Requirements

- Node.js 16+
- npm or yarn

## Installation

1. Clone or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## CSV File Format

Your CSV file should contain the following columns:

| Description  | Quantity | Unit Price |
| ------------ | -------- | ---------- |
| Product Name | 2        | 50.00      |
| Service      | 1        | 100.00     |

**Supported Column Names:**

- Description: `description`, `item`, `name`, `product`, `itemname`
- Quantity: `quantity`, `qty`, `amount`, `count`
- Unit Price: `unitprice`, `price`, `cost`, `unit_price`, `unitcost`

## API Endpoints

### Upload and Parse CSV

```
POST /api/upload-csv
Content-Type: multipart/form-data

Body: csvFile (file)

Response:
{
  "success": true,
  "message": "CSV file processed successfully",
  "itemsCount": 2,
  "items": [
    {
      "description": "Product",
      "quantity": 2,
      "unitPrice": 50,
      "total": 100
    }
  ]
}
```

### Generate Invoice

```
POST /api/generate-invoice
Content-Type: application/json

Body:
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "invoiceNumber": "INV-001",
  "invoiceDate": "2025-12-11",
  "items": [
    {
      "description": "Product",
      "quantity": 2,
      "unitPrice": 50
    }
  ]
}

Response: PDF file download
```

### Get All Invoices

```
GET /api/invoices

Response:
{
  "success": true,
  "count": 5,
  "invoices": [...]
}
```

### Get Specific Invoice

```
GET /api/invoices/:invoiceId

Response:
{
  "id": "uuid",
  "invoiceNumber": "INV-001",
  "customerName": "John Doe",
  ...
}
```

### Delete Invoice

```
DELETE /api/invoices/:invoiceId

Response:
{
  "success": true,
  "message": "Invoice deleted successfully"
}
```

## Usage Guide

1. **Upload CSV File**: Navigate to "Upload & Generate" tab and select your CSV file
2. **Review Items**: The system will parse and display all items with their totals
3. **Enter Customer Info**: Fill in customer name, email (optional), and invoice details
4. **Generate Invoice**: Click "Generate Invoice PDF" to create and download the PDF
5. **View Invoices**: Switch to "View Invoices" tab to see all generated invoices
6. **Manage Invoices**: View details or delete invoices as needed

## File Size Limits

- CSV File: Up to 50MB
- Invoice Items: No practical limit

## Features

### CSV Parsing

- Automatic column name detection
- Data type validation
- Error reporting for invalid rows
- Support for multiple column name variants

### PDF Generation

- Professional invoice layout
- Automatic calculations (subtotal, tax, total)
- Customer information display
- Itemized breakdown
- Company information section
- Timestamp and invoice ID

### Data Persistence

- JSON-based storage
- Automatic backup creation
- Invoice history tracking
- Date range filtering support

## Error Handling

The application includes comprehensive error handling:

- CSV validation errors
- File upload errors
- PDF generation errors
- Data persistence errors
- Input validation errors

All errors are logged and returned with descriptive messages.

## Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **PDF**: PDFKit
- **CSV Parsing**: csv-parser
- **Data Storage**: JSON files

## Development

### Code Statistics

- **Files**: 18+
- **Lines of Code**: 500+
- **Modular Architecture**: Service, Controller, Route separation
- **Error Handling**: Comprehensive middleware and try-catch blocks
- **Validation**: Multi-level validation for all inputs

### Running Tests

```bash
npm test
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Fast CSV parsing with streaming
- Efficient PDF generation
- Responsive UI with minimal dependencies
- Optimized file storage

## Security Features

- XSS prevention in frontend
- Input validation and sanitization
- Error message safety (no sensitive data leakage)
- File type validation
- Safe file handling

## Future Enhancements

- Email invoice delivery
- Multi-currency support
- Invoice templates customization
- Database integration (MongoDB, PostgreSQL)
- Authentication and user accounts
- Invoice filtering and search
- Bulk operations
- Email notifications

## License

MIT

## Support

For issues or questions, please refer to the documentation or check the error messages in the application.

## Version

1.0.0 - Initial Release
