# Configuration

Default configuration for Invoice Maker application.

## Environment Variables

Create a `.env` file in the project root:

```
PORT=3000
NODE_ENV=development
```

## Server Configuration

- Default Port: 3000
- Upload Directory: ./uploads/
- Invoices Directory: ./invoices/
- Data Directory: ./data/

## Tax Configuration

Default tax rate: 10% (can be modified in pdfGenerator.js and csvParser.js)

## File Limits

- Max file upload size: 50MB (configured in multer)
- CSV parsing: Handles unlimited rows

## CORS Settings

Currently allows all origins. For production, configure CORS in src/index.js

## Database

Uses JSON file-based storage at `./data/invoices.json`

For production deployment, consider migrating to:

- MongoDB
- PostgreSQL
- MySQL
