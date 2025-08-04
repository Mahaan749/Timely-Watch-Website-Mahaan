# Timely Watch Website

A modern, responsive e-commerce website for luxury watches built with React and Node.js.

## Features Implemented

### ✅ Responsive & Mobile-First Design

- Fully responsive design that works on all devices
- Mobile-first approach with optimized layouts
- Touch-friendly navigation and interactions

### ✅ Advanced Search & Filtering

- Real-time search functionality
- Filter by category, price range, and stock availability
- Clear filters option
- Results count display

### ✅ User Authentication

- User registration and login
- localStorage-based authentication
- Protected routes and user sessions
- Form validation and error handling

### ✅ Product Management

- Dynamic product loading from backend
- Real-time inventory updates
- Product details with customization options
- Stock status indicators

### ✅ Backend API

- Node.js/Express server
- RESTful API endpoints
- JSON file-based data storage
- User management and order processing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd watch-website
   ```

2. **Install Frontend Dependencies**

   ```bash
   cd react-timely
   npm install
   ```

3. **Install Backend Dependencies**

   ```bash
   cd backend
   npm install
   ```

4. **Start the Backend Server**

   ```bash
   cd backend
   npm start
   ```

   The backend will run on `http://localhost:5000`

5. **Start the Frontend Development Server**
   ```bash
   cd react-timely
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## API Endpoints

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search` - Search and filter products
- `GET /api/categories` - Get all categories

### Users

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login

### Orders

- `POST /api/orders` - Create new order
- `GET /api/orders/user/:userId` - Get user orders
- `PUT /api/orders/:id/status` - Update order status

## Project Structure

```
react-timely/
├── src/
│   ├── pages/
│   │   ├── Homepage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── ResearchPage.jsx
│   │   ├── Aboutus.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── server.js
│   ├── package.json
│   └── data/
│       ├── products.json
│       ├── users.json
│       └── orders.json
└── public/
    ├── style.css
    ├── Images/
    └── icons_images/
```

## Features in Detail

### Search & Filtering

- **Search**: Real-time search by product name and description
- **Category Filter**: Filter by watch categories (Men's, Women's, etc.)
- **Price Range**: Set minimum and maximum price filters
- **Stock Filter**: Show only in-stock items
- **Clear Filters**: Reset all filters with one click

### User Authentication

- **Registration**: Create new account with username, email, and password
- **Login**: Secure login with email and password
- **Session Management**: Automatic login persistence using localStorage
- **Form Validation**: Client-side validation with error messages

### Responsive Design

- **Mobile (≤480px)**: Single column layout, optimized touch targets
- **Tablet (≤768px)**: Two-column product grid, stacked navigation
- **Desktop (>768px)**: Full multi-column layout with sidebar filters

### Product Features

- **Dynamic Loading**: Products loaded from backend API
- **Stock Management**: Real-time stock status and updates
- **Product Details**: Comprehensive product information
- **Customization Options**: Strap, dial, and engraving options

## Testing the API

You can test the backend API using Postman or any API client:

1. **Get All Products**

   ```
   GET http://localhost:5000/api/products
   ```

2. **Search Products**

   ```
   GET http://localhost:5000/api/products/search?query=blue&category=Men's Watch&minPrice=5000&maxPrice=15000&inStock=true
   ```

3. **Register User**

   ```
   POST http://localhost:5000/api/users/register
   Content-Type: application/json

   {
     "username": "testuser",
     "email": "test@example.com",
     "password": "password123"
   }
   ```

4. **Login User**

   ```
   POST http://localhost:5000/api/users/login
   Content-Type: application/json

   {
     "email": "test@example.com",
     "password": "password123"
   }
   ```

## Future Enhancements

- [ ] Shopping cart functionality
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Order tracking system
- [ ] Product customization interface
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced product filtering
- [ ] SEO optimization

## Technologies Used

- **Frontend**: React 19, React Router DOM, Vite
- **Backend**: Node.js, Express.js
- **Styling**: CSS3 with responsive design
- **Data Storage**: JSON files (for demo purposes)
- **Authentication**: localStorage-based session management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
