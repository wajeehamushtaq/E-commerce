# Basic Product API v2 Documentation

This is a simple RESTful API for managing products using JSON file storage. The API provides basic CRUD operations for products.

## Base URL
```
http://localhost:4001/api/v2
```

## Endpoints

### 1. GET /products
Returns a list of all products.

**URL:** `GET /api/v2/products`

**Response:**
```json
{
    "success": true,
    "count": 4,
    "category": "all",
    "products": [
        {
            "id": "123245",
            "title": "A Book",
            "imageUrl": "https://www.publicdomainpictures.net/pictures/10000/velka/1-1210009435EGmE.jpg",
            "description": "This is an awesome book!",
            "price": "19",
            "category": "Books"
        }
    ]
}
```

### 2. GET /products/:id
Returns a single product by ID.

**URL:** `GET /api/v2/products/123245`

**Response:**
```json
{
    "success": true,
    "product": {
        "id": "123245",
        "title": "A Book",
        "imageUrl": "https://www.publicdomainpictures.net/pictures/10000/velka/1-1210009435EGmE.jpg",
        "description": "This is an awesome book!",
        "price": "19",
        "category": "Books"
    }
}
```

### 3. GET /products?category=Apparel
Filters products by category.

**URL:** `GET /api/v2/products?category=Apparel`

**Response:**
```json
{
    "success": true,
    "count": 2,
    "category": "Apparel",
    "products": [
        {
            "id": "3435",
            "title": "T-Shirt",
            "imageUrl": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
            "description": "Comfortable cotton t-shirt",
            "price": "25",
            "category": "Apparel"
        },
        {
            "id": "6767",
            "title": "Jeans",
            "imageUrl": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
            "description": "Classic blue jeans",
            "price": "45",
            "category": "Apparel"
        }
    ]
}
```

### 4. POST /products
Creates a new product.

**URL:** `POST /api/v2/products`

**Request Body:**
```json
{
    "title": "New Product",
    "imageUrl": "https://example.com/image.jpg",
    "description": "Product description",
    "price": "29.99",
    "category": "Electronics"
}
```

**Required Fields:**
- `title` (string, 1-100 characters)
- `imageUrl` (string, valid URL)
- `description` (string, 1-500 characters)
- `price` (number, positive value, max 999,999.99)

**Optional Fields:**
- `category` (string, max 50 characters) - defaults to "General"

**Validation Rules:**
- Title must be non-empty and less than 100 characters
- Image URL must be a valid URL format
- Description must be non-empty and less than 500 characters
- Price must be a positive number less than 1,000,000
- Category must be less than 50 characters if provided
- Duplicate titles are not allowed (case-insensitive)

**Response:**
```json
{
    "success": true,
    "message": "Product created successfully",
    "product": {
        "id": "1703123456789abc123def",
        "title": "New Product",
        "imageUrl": "https://example.com/image.jpg",
        "description": "Product description",
        "price": "29.99",
        "category": "Electronics"
    }
}
```

## Error Responses

### 400 Bad Request - Validation Errors
```json
{
    "success": false,
    "message": "Validation failed",
    "errors": [
        "Title is required and must be a non-empty string",
        "Image URL must be a valid URL",
        "Price must be a valid positive number"
    ],
    "error": "VALIDATION_ERROR"
}
```

### 400 Bad Request - Missing ID
```json
{
    "success": false,
    "message": "Product ID is required",
    "error": "MISSING_ID"
}
```

### 400 Bad Request - Invalid Category
```json
{
    "success": false,
    "message": "Category parameter must be a non-empty string",
    "error": "INVALID_CATEGORY"
}
```

### 404 Not Found
```json
{
    "success": false,
    "message": "Product not found",
    "error": "PRODUCT_NOT_FOUND",
    "requestedId": "invalid-id"
}
```

### 409 Conflict - Duplicate Product
```json
{
    "success": false,
    "message": "Product with this title already exists",
    "error": "DUPLICATE_PRODUCT",
    "existingProductId": "123245"
}
```

### 500 Internal Server Error
```json
{
    "success": false,
    "message": "Failed to save product",
    "error": "SAVE_ERROR"
}
```

## Data Storage

Products are stored in the `data/products.json` file. The API reads from and writes to this file for all operations.

## Swagger Documentation

The API is documented using OpenAPI 3.0 specification in `swagger-v2.yaml`. Here are several ways to view and test the documentation:

### **Method 1: Swagger UI (Integrated with your server)**
1. Start your server: `npm run server`
2. Open browser: `http://localhost:4001/api-docs`
3. Interactive documentation with "Try it out" feature

### **Method 2: Standalone HTML**
1. Open `swagger-ui.html` in your browser
2. No server required - works offline
3. Make sure `swagger-v2.yaml` is in the same directory

### **Method 3: Online Swagger Editor**
1. Go to: https://editor.swagger.io/
2. Import `swagger-v2.yaml` file
3. View and edit documentation online

### **Method 4: Postman Import**
1. Open Postman
2. Click "Import" → "File"
3. Select `swagger-v2.yaml`
4. Generate a complete Postman collection

### **Method 5: VS Code Extension**
1. Install "OpenAPI (Swagger) Editor" extension
2. Open `swagger-v2.yaml` file
3. View formatted documentation with syntax highlighting

## Available Categories

- Books
- Apparel
- Electronics
- General (default for new products)

## Testing the API

You can test the API using tools like:
- Postman
- cURL
- Thunder Client (VS Code extension)
- Swagger UI (using the swagger-v2.yaml file)

### Example cURL commands:

```bash
# Get all products
curl http://localhost:4001/api/v2/products

# Get product by ID
curl http://localhost:4001/api/v2/products/123245

# Get products by category
curl http://localhost:4001/api/v2/products?category=Apparel

# Create a new product
curl -X POST http://localhost:4001/api/v2/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Product",
    "imageUrl": "https://example.com/test.jpg",
    "description": "A test product",
    "price": "15.99",
    "category": "Electronics"
  }'
``` 