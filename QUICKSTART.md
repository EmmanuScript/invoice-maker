# Getting Started

## Quick Start Guide

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will be available at `http://localhost:3000`

### Development Mode

```bash
npm run dev
```

This starts the server with auto-reload on file changes.

## First Steps

1. **Access the Web Interface**

   - Open `http://localhost:3000` in your browser
   - You should see the Invoice Generator interface

2. **Prepare Your CSV File**

   - Create a CSV file with columns: Description, Quantity, Unit Price
   - See `samples/sample-items.csv` for an example

3. **Generate Your First Invoice**
   - Click "Upload & Generate"
   - Select your CSV file
   - Review the items
   - Enter customer information
   - Click "Generate Invoice PDF"

## Directory Structure

```
├── src/              # Backend source code
├── public/           # Frontend files (HTML, CSS, JS)
├── invoices/         # Generated PDF invoices
├── data/             # Invoice data storage (JSON)
├── samples/          # Sample CSV files
└── tests/            # Test files
```

## Sample CSV File

You'll find a sample CSV file at `samples/sample-items.csv` that you can use to test the application.

## Project Statistics

- **Total Files**: 20+
- **Lines of Code**: 1000+
- **Modules**: 10+ core modules
- **APIs**: 5 REST endpoints
- **Features**: CSV parsing, PDF generation, invoice management

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, change it in `.env`:

```
PORT=3001
```

### CSV File Not Parsing

- Ensure your CSV has the correct columns
- Check that column names match one of the aliases
- Verify no special characters in the header row

### PDF Generation Failed

- Check that customer name is provided
- Verify all items have valid data
- Ensure the invoices directory is writable

## Support

For detailed API documentation, see `API.md`
For configuration options, see `CONFIG.md`
For full README, see `README.md`

## Next Steps

- Explore the API endpoints in `API.md`
- Customize the invoice template in `src/utils/pdfGenerator.js`
- Add authentication in `src/index.js`
- Configure database in `src/services/invoiceService.js`
