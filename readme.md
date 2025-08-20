# Vendor Management API Documentation

## Base URL

```
/api
```

## Overview

This API provides endpoints for managing vendors and their transactions in the system. It supports creating, updating, deleting, and fetching vendors with pagination support, as well as managing bill uploads and transaction tracking.

## Error Handling

All endpoints return consistent error responses:

### Success Response Format

```json
{
  "data": "response_data_here"
}
```

### Error Response Format

```json
{
  "error": "Error message here"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation errors)
- `404` - Not Found
- `500` - Internal Server Error

---

## Endpoints

### Vendor Management

### 1. Create Vendor

**POST** `/vendor/create`

Creates a new vendor in the system.

#### Request Body

```json
{
  "vendor_name": "string (required)",
  "vendor_contact_number": "string (required)",
  "vendor_address": "string (required)"
}
```

#### Request Example

```json
{
  "vendor_name": "ABC Electronics",
  "vendor_contact_number": "+1-555-0123",
  "vendor_address": "123 Main Street, City, State 12345"
}
```

#### Success Response

**Status Code:** `201 Created`

```json
{
  "newVendor": {
    "vendor_id": 1,
    "vendor_name": "ABC Electronics",
    "vendor_contact_number": "+1-555-0123",
    "vendor_address": "123 Main Street, City, State 12345",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Error Responses

**Status Code:** `400 Bad Request`

```json
{
  "error": "Validation error message"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "Something went wrong"
}
```

---

### 2. Update Vendor

**PUT** `/vendor/edit/:id`

Updates an existing vendor's information.

#### URL Parameters

- `id` (integer, required) - The vendor ID

#### Request Body

```json
{
  "vendor_name": "string (optional)",
  "vendor_contact_number": "string (optional)",
  "vendor_address": "string (optional)"
}
```

#### Request Example

```json
{
  "vendor_name": "ABC Electronics Updated",
  "vendor_contact_number": "+1-555-0124",
  "vendor_address": "456 Updated Street, City, State 12345"
}
```

#### Success Response

**Status Code:** `200 OK`

```json
{
  "msg": "vendor updated"
}
```

#### Error Responses

**Status Code:** `404 Not Found`

```json
{
  "message": "Vendor not found"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "something went wrong"
}
```

---

### 3. Delete Vendor

**DELETE** `/vendor/delete/:id`

Deletes a vendor from the system.

#### URL Parameters

- `id` (integer, required) - The vendor ID

#### Success Response

**Status Code:** `200 OK`

```json
{
  "msg": "vendor deleted"
}
```

#### Error Responses

**Status Code:** `404 Not Found`

```json
{
  "message": "Vendor not found"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "something went wrong"
}
```

---

### 4. Fetch Vendors (with Pagination)

**GET** `/vendor/list`

Retrieves a paginated list of vendors.

#### Query Parameters

- `page` (integer, optional) - Page number (default: 1, minimum: 1)

#### Request Example

```
GET /vendor/list?page=1
```

#### Success Response

**Status Code:** `200 OK`

```json
{
  "vendors": [
    {
      "vendor_id": 1,
      "vendor_name": "ABC Electronics",
      "vendor_contact_number": "+1-555-0123",
      "vendor_address": "123 Main Street, City, State 12345",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    },
    {
      "vendor_id": 2,
      "vendor_name": "XYZ Supplies",
      "vendor_contact_number": "+1-555-0124",
      "vendor_address": "789 Another Ave, City, State 54321",
      "created_at": "2024-01-15T11:00:00.000Z",
      "updated_at": "2024-01-15T11:00:00.000Z"
    }
  ]
}
```

#### Pagination Details

- **Items per page:** 10 (fixed)
- **Ordering:** By vendor_id in descending order (newest first)
- **Page validation:** Returns 404 if page exceeds available pages

#### Error Responses

**Status Code:** `400 Bad Request`

```json
{
  "error": "Page number must be greater than 0"
}
```

**Status Code:** `404 Not Found`

```json
{
  "error": "Page not found"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "Something went wrong"
}
```

---

### 5. Export Vendor to PDF

**GET** `/vendor/export/pdf/:id`

Exports a vendor's information to a PDF file.

#### URL Parameters

- `id` (integer, required) - The vendor ID

#### Request Example

```
GET /vendor/export/pdf/1
```

#### Success Response

**Status Code:** `200 OK`

**Content-Type:** `application/pdf`

**Content-Disposition:** `attachment; filename=vendor_{id}.pdf`

Returns a PDF file containing:

- Vendor ID
- Vendor Name
- Contact Number
- Address
- Total Amount
- Pending Amount
- Status

#### Error Responses

**Status Code:** `404 Not Found`

```json
{
  "error": "not found"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "Failed to export vendor to PDF"
}
```

#### Notes

- This endpoint generates a PDF report for a specific vendor
- The PDF is returned as a downloadable attachment
- Uses PDFDocument library for PDF generation
- File naming convention: `vendor_{vendor_id}.pdf`

---

### Transaction Management

### 6. Upload Bill

**POST** `/transaction/:id`

Uploads a bill file for a specific vendor and creates a transaction record.

#### URL Parameters

- `id` (integer, required) - The vendor ID

#### Request Body (Multipart Form Data)

```
bill_amount: integer (required) - Amount of the bill
transaction_date: string (required) - Date in ISO format (YYYY-MM-DD)
file: file (required) - Bill file (PDF, image, etc.)
```

#### Request Example

```bash
curl -X POST http://localhost:3000/api/v1/transaction/1 \
  -F "bill_amount=5000" \
  -F "transaction_date=2024-01-15" \
  -F "file=@/path/to/bill.pdf"
```

#### Success Response

**Status Code:** `201 Created`

```json
{
  "newBill": {
    "transaction_id": 1,
    "vendor_id": 1,
    "bill_amount": 5000,
    "transaction_date": "2024-01-15T00:00:00.000Z",
    "bill_file_url": "uploads/bills/filename.pdf",
    "status": "Pending",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Error Responses

**Status Code:** `404 Not Found`

```json
{
  "error": "Vendor not found"
}
```

**Status Code:** `400 Bad Request`

```json
{
  "error": "Validation error message"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "Something went wrong"
}
```

#### Notes

- This endpoint requires file upload middleware (multer)
- Supported file formats depend on multer configuration
- Automatically updates vendor's total_amount, pending_amount, and status
- If an error occurs, the uploaded file is automatically deleted
- Vendor status is set to "Pending" after bill upload

---

### 7. Fetch All Bills for Vendor

**GET** `/transaction/list/:id`

Retrieves all transaction records for a specific vendor.

#### URL Parameters

- `id` (integer, required) - The vendor ID

#### Request Example

```
GET /transaction/list/1
```

#### Success Response

**Status Code:** `200 OK`

```json
{
  "allBills": [
    {
      "transaction_id": 2,
      "vendor_id": 1,
      "bill_amount": 3000,
      "transaction_date": "2024-01-16T00:00:00.000Z",
      "bill_file_url": "uploads/bills/bill2.pdf",
      "status": "Paid",
      "created_at": "2024-01-16T09:15:00.000Z",
      "updated_at": "2024-01-16T14:20:00.000Z"
    },
    {
      "transaction_id": 1,
      "vendor_id": 1,
      "bill_amount": 5000,
      "transaction_date": "2024-01-15T00:00:00.000Z",
      "bill_file_url": "uploads/bills/bill1.pdf",
      "status": "Pending",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### Error Responses

**Status Code:** `404 Not Found`

```json
{
  "error": "Not found"
}
```

**Status Code:** `500 Internal Server Error`

```json
{
  "error": "something went wrong"
}
```

---

## Data Models

### Vendor Object

```json
{
  "vendor_id": "integer (auto-generated)",
  "vendor_name": "string",
  "vendor_contact_number": "string",
  "vendor_address": "string",
  "total_amount": "integer (default: 0)",
  "pending_amount": "integer (default: 0)",
  "status": "enum (Pending, Paid, Overdue)",
  "created_at": "datetime (auto-generated)",
  "updated_at": "datetime (auto-generated)"
}
```

### Transaction Object

```json
{
  "transaction_id": "integer (auto-generated)",
  "vendor_id": "integer (foreign key)",
  "bill_amount": "integer",
  "transaction_date": "datetime",
  "bill_file_url": "string (file path)",
  "status": "enum (Pending, Paid, Overdue)",
  "created_at": "datetime (auto-generated)",
  "updated_at": "datetime (auto-generated)"
}
```

### Status Enum Values

- `Pending` - Transaction is awaiting payment
- `Paid` - Transaction has been completed
- `Overdue` - Transaction payment is overdue

---

## Validation Rules

### Create Vendor Validation

- `vendor_name`: Required, must be a non-empty string
- `vendor_contact_number`: Required, must be a valid phone number format
- `vendor_address`: Required, must be a non-empty string

### Update Vendor Validation

- All fields are optional
- If provided, fields must meet the same validation criteria as create

### Bill Upload Validation

- `bill_amount`: Required, must be a positive integer
- `transaction_date`: Required, must be a valid date in ISO format (YYYY-MM-DD)
- `file`: Required, must be a valid file (format depends on multer configuration)

### Pagination Validation

- `page`: Must be a positive integer greater than 0
- Maximum page is calculated based on total vendors and items per page (10)

---

## Example Usage

### Create a new vendor

```bash
curl -X POST http://localhost:3000/api/v1/vendor/create \
  -H "Content-Type: application/json" \
  -d '{
    "vendor_name": "Tech Solutions Inc",
    "vendor_contact_number": "+1-555-9999",
    "vendor_address": "100 Tech Park, Innovation City, CA 90210"
  }'
```

### Update vendor

```bash
curl -X PUT http://localhost:3000/api/v1/vendor/edit/1 \
  -H "Content-Type: application/json" \
  -d '{
    "vendor_name": "Tech Solutions Inc - Updated"
  }'
```

### Delete vendor

```bash
curl -X DELETE http://localhost:3000/api/v1/vendor/delete/1
```

### Fetch vendors (page 1)

```bash
curl -X GET "http://localhost:3000/api/v1/vendor/list?page=1"
```

### Export vendor to PDF

```bash
curl -X GET http://localhost:3000/api/v1/vendor/export/pdf/1
```

### Upload a bill for vendor

```bash
curl -X POST http://localhost:3000/api/v1/transaction/1 \
  -F "bill_amount=5000" \
  -F "transaction_date=2024-01-15" \
  -F "file=@/path/to/bill.pdf"
```

### Fetch all bills for a vendor

```bash
curl -X GET http://localhost:3000/api/v1/transaction/list/1
```

---

## Notes

1. **File Upload**: The bill upload endpoint uses multer middleware for file handling.

2. **Database Relations**: The system maintains referential integrity between vendors and transactions through foreign keys.

3. **Automatic Updates**: When uploading a bill, the vendor's total_amount and pending_amount are automatically incremented, and the status is set to "Pending".

4. **File Cleanup**: If an error occurs during bill upload, the uploaded file is automatically deleted to prevent orphaned files.

5. **Status Management**: The system uses Prisma enum types for status fields (Pending, Paid, Overdue).

6. **Error Handling**: All endpoints include comprehensive error handling for common database errors and validation failures.

7. **Date Handling**: Transaction dates are stored as DateTime objects and should be provided in ISO format.

8. **Transaction Ordering**: Transaction records are returned in descending order by transaction_id (newest first) to match the vendor list ordering pattern.

9. **PDF Export**: The vendor PDF export feature uses PDFDocument library to generate downloadable vendor reports with all essential vendor information.
