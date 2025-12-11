# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### 1. Upload and Parse CSV

**Endpoint:** `POST /upload-csv`

**Description:** Uploads a CSV file and parses it into invoice items

**Request:**

- Method: `POST`
- Content-Type: `multipart/form-data`
- Body Parameters:
  - `csvFile` (file, required): CSV file with items data

**Response Success (200):**

```json
{
  "success": true,
  "message": "CSV file processed successfully",
  "itemsCount": 2,
  "items": [
    {
      "description": "Product A",
      "quantity": 2,
      "unitPrice": 50.0,
      "total": 100.0
    },
    {
      "description": "Product B",
      "quantity": 1,
      "unitPrice": 75.5,
      "total": 75.5
    }
  ]
}
```

**Response Error (400/500):**

```json
{
  "error": "File must be a CSV file"
}
```

---

### 2. Generate Invoice

**Endpoint:** `POST /generate-invoice`

**Description:** Generates a PDF invoice from invoice data

**Request:**

- Method: `POST`
- Content-Type: `application/json`
- Body:

```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "items": [
    {
      "description": "Product A",
      "quantity": 2,
      "unitPrice": 50.0
    }
  ],
  "invoiceNumber": "INV-2025-001",
  "invoiceDate": "2025-12-11"
}
```

**Response Success (200):**

- Returns: PDF file download
- Header: `Content-Disposition: attachment; filename="invoice-INV-2025-001.pdf"`

**Response Error (400/500):**

```json
{
  "error": "Missing required fields: customerName and items array"
}
```

---

### 3. Get All Invoices

**Endpoint:** `GET /invoices`

**Description:** Retrieves all generated invoices

**Request:**

- Method: `GET`

**Response Success (200):**

```json
{
  "success": true,
  "count": 3,
  "invoices": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "invoiceNumber": "INV-2025-001",
      "invoiceDate": "2025-12-11",
      "customerName": "John Doe",
      "customerEmail": "john@example.com",
      "items": [...],
      "subtotal": 175.50,
      "tax": 17.55,
      "total": 193.05,
      "createdAt": "2025-12-11T10:30:00.000Z"
    }
  ]
}
```

---

### 4. Get Specific Invoice

**Endpoint:** `GET /invoices/:invoiceId`

**Description:** Retrieves a specific invoice by ID

**Request:**

- Method: `GET`
- URL Parameters:
  - `invoiceId` (string, required): UUID of the invoice

**Response Success (200):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "invoiceNumber": "INV-2025-001",
  "invoiceDate": "2025-12-11",
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "items": [...],
  "subtotal": 175.50,
  "tax": 17.55,
  "total": 193.05,
  "createdAt": "2025-12-11T10:30:00.000Z"
}
```

**Response Error (404):**

```json
{
  "error": "Invoice not found"
}
```

---

### 5. Delete Invoice

**Endpoint:** `DELETE /invoices/:invoiceId`

**Description:** Deletes an invoice by ID

**Request:**

- Method: `DELETE`
- URL Parameters:
  - `invoiceId` (string, required): UUID of the invoice

**Response Success (200):**

```json
{
  "success": true,
  "message": "Invoice deleted successfully"
}
```

**Response Error (404):**

```json
{
  "error": "Invoice not found"
}
```

---

## Error Responses

### 400 Bad Request

```json
{
  "error": {
    "message": "Invalid request data",
    "status": 400,
    "timestamp": "2025-12-11T10:30:00.000Z"
  }
}
```

### 404 Not Found

```json
{
  "error": {
    "message": "Resource not found",
    "status": 404,
    "timestamp": "2025-12-11T10:30:00.000Z"
  }
}
```

### 500 Internal Server Error

```json
{
  "error": {
    "message": "Internal server error",
    "status": 500,
    "timestamp": "2025-12-11T10:30:00.000Z"
  }
}
```

---

## CSV File Format Requirements

### Required Columns

The CSV file must contain at least these three columns (case-insensitive):

1. **Description** (Aliases: `item`, `name`, `product`, `itemname`)
2. **Quantity** (Aliases: `qty`, `amount`, `count`)
3. **Unit Price** (Aliases: `price`, `cost`, `unit_price`, `unitcost`)

### Example CSV Format

```
Description,Quantity,Unit Price
Laptop,1,999.99
Mouse,2,25.50
Keyboard,1,79.99
Monitor,2,349.99
```

### Validation Rules

- Description: Non-empty string
- Quantity: Positive number
- Unit Price: Non-negative number (>=0)

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider implementing:

- Request rate limiting
- File upload size limits
- API key authentication

---

## Authentication

Currently no authentication is required. For production, add:

- JWT token validation
- API key authentication
- User session management

---

## Examples

### cURL Examples

**Upload CSV:**

```bash
curl -X POST http://localhost:3000/api/upload-csv \
  -F "csvFile=@items.csv"
```

**Generate Invoice:**

```bash
curl -X POST http://localhost:3000/api/generate-invoice \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "items": [
      {"description": "Product", "quantity": 1, "unitPrice": 50}
    ],
    "invoiceNumber": "INV-001",
    "invoiceDate": "2025-12-11"
  }' \
  --output invoice.pdf
```

**Get All Invoices:**

```bash
curl http://localhost:3000/api/invoices
```

---

## Versioning

Current API Version: 1.0.0

For breaking changes in future versions, the endpoint structure may change to include version prefix (e.g., `/api/v2/...`)
