# Watch Store Backend API

A Node.js backend API for the Watch Store e-commerce application built with Express, MongoDB, and JWT authentication.

## Features

- **User Authentication**: Registration, login, and JWT token-based authentication
- **Product Management**: CRUD operations for watch products with filtering
- **Order Management**: Create, view, and update orders
- **Feedback System**: Product reviews and ratings
- **Database**: MongoDB with Mongoose ODM

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Postman (for API testing)

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the backend directory with:

   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/watchstore
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

3. **Start MongoDB:**

   - Local: Start MongoDB service
   - Atlas: Use your MongoDB Atlas connection string

4. **Run the server:**
   ```bash
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL: `http://localhost:5000/api`

### Authentication

- `POST /users/register` - Register a new user
- `POST /users/login` - Login user
- `GET /users/profile` - Get user profile (Protected)

### Products

- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `POST /products` - Create product (Protected)
- `PUT /products/:id` - Update product (Protected)
- `DELETE /products/:id` - Delete product (Protected)

### Orders

- `POST /orders` - Create new order (Protected)
- `GET /orders/myorders` - Get user orders (Protected)
- `GET /orders/:id` - Get order by ID (Protected)
- `PUT /orders/:id/pay` - Mark order as paid (Protected)
- `PUT /orders/:id/status` - Update order status (Protected)

### Feedback

- `POST /feedback` - Create feedback (Protected)
- `GET /feedback/product/:productId` - Get product feedback
- `GET /feedback/myfeedback` - Get user feedback (Protected)
- `PUT /feedback/:id` - Update feedback (Protected)
- `DELETE /feedback/:id` - Delete feedback (Protected)

## Postman Testing Guide

### 1. User Registration

**POST** `http://localhost:5000/api/users/register`

```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2. User Login

**POST** `http://localhost:5000/api/users/login`

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

_Save the returned token for protected routes_

### 3. Create Products (Protected)

**POST** `http://localhost:5000/api/products`
Headers: `Authorization: Bearer YOUR_TOKEN`

```json
{
  "name": "Luxury Chronograph Watch",
  "category": "Luxury",
  "style": "Chronograph",
  "color": "Silver",
  "price": 2500,
  "image": "/Images/product1.jpg",
  "description": "Premium luxury chronograph watch with leather strap"
}
```

### 4. Get All Products

**GET** `http://localhost:5000/api/products`

### 5. Create Order (Protected)

**POST** `http://localhost:5000/api/orders`
Headers: `Authorization: Bearer YOUR_TOKEN`

```json
{
  "products": [
    {
      "product": "PRODUCT_ID_FROM_STEP_3",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "Cash on Delivery"
}
```

### 6. Create Feedback (Protected)

**POST** `http://localhost:5000/api/feedback`
Headers: `Authorization: Bearer YOUR_TOKEN`

```json
{
  "productId": "PRODUCT_ID_FROM_STEP_3",
  "rating": 5,
  "comment": "Excellent watch! Great quality and fast delivery."
}
```

## Testing Workflow

1. **Start the server** and ensure MongoDB is running
2. **Register a user** using the registration endpoint
3. **Login** to get your JWT token
4. **Create products** using the token in Authorization header
5. **Create orders** with the product IDs
6. **Add feedback** for the products
7. **Test all GET endpoints** to verify data

## Database Models

### User

- username, email, password, createdAt

### Product

- name, category, style, color, price, image, description, inStock, createdAt

### Order

- user, products[], totalAmount, shippingAddress, paymentMethod, status, orderDate

### Feedback

- user, product, rating, comment, createdAt

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

All error responses include a `message` field with details.
