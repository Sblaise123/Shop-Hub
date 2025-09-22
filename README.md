# Shop-Hub
Ecommerce Platform 
# ShopHub - Full-Stack E-Commerce Platform

<div align="center">
  <h3>🛒 Modern E-Commerce Solution Built with React, Node.js, PostgreSQL & Stripe</h3>
  <p>A complete online shopping platform featuring user authentication, product management, shopping cart, and secure payment processing.</p>
  
  ![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)
  ![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15.x-336791?style=for-the-badge&logo=postgresql&logoColor=white)
  ![Stripe](https://img.shields.io/badge/Stripe-Payment-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
</div>

## 🌟 Features

### 🛍️ **Core E-Commerce Functionality**
- **Product Catalog**: Browse products with search, filtering, and category selection
- **Shopping Cart**: Add, remove, and update quantities with real-time calculations
- **Wishlist**: Save favorite products for later
- **User Authentication**: Secure login/register system with JWT tokens
- **Checkout Process**: Multi-step checkout with shipping and payment forms
- **Order Management**: Track order history and status
- **Inventory Tracking**: Real-time stock updates and out-of-stock handling

### 💳 **Payment Integration**
- **Stripe Integration**: Secure credit card processing
- **Multiple Payment Methods**: Support for various payment options
- **Tax Calculation**: Automatic tax computation based on location
- **Shipping Logic**: Free shipping threshold and delivery options

### 📱 **User Experience**
- **Responsive Design**: Mobile-first approach for all devices
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Real-time Updates**: Instant feedback for user interactions
- **Search & Filters**: Advanced product discovery features
- **Multiple View Modes**: Grid and list views for product browsing

## 🚀 Tech Stack

### **Frontend**
- **React 18** - Modern React with Hooks and Context API
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful SVG icons
- **JavaScript ES6+** - Modern JavaScript features

### **Backend** *(Production Ready)*
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Stripe API** - Payment processing

### **Development Tools**
- **Vite** - Fast build tool
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control

## 🏁 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v15 or higher)
- Stripe account for payments

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shophub-ecommerce.git
   cd shophub-ecommerce
   ```

2. **Install dependencies**
   ```bash
   # Frontend dependencies
   npm install

   # Backend dependencies (if using separate backend)
   cd backend
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL=postgresql://username:password@localhost:5432/shophub

   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key

   # Stripe Keys
   STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

   # Server Configuration
   PORT=3001
   NODE_ENV=development
   ```

4. **Database Setup**
   ```bash
   # Create database
   createdb shophub

   # Run migrations
   npm run migrate

   # Seed sample data
   npm run seed
   ```

5. **Start Development Server**
   ```bash
   # Start frontend (React)
   npm run dev

   # Start backend (Node.js) - in separate terminal
   cd backend
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
shophub-ecommerce/
├── public/                 # Static files
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ...
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── CartPage.jsx
│   │   └── ...
│   ├── context/           # React Context providers
│   │   └── AppContext.jsx
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── styles/            # CSS files
│   └── App.jsx            # Main App component
├── backend/               # Backend API
│   ├── controllers/       # Route controllers
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   └── server.js         # Express server
├── database/
│   ├── migrations/       # Database migrations
│   └── seeds/           # Sample data
└── README.md
```

## 🔧 Available Scripts

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
```

### Backend
```bash
npm run dev          # Start development server with nodemon
npm run start        # Start production server
npm run migrate      # Run database migrations
npm run seed         # Seed sample data
npm test             # Run tests
```

## 🗃️ Database Schema

### Products Table
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    category VARCHAR(100),
    image_url VARCHAR(500),
    stock_quantity INTEGER DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    stripe_payment_id VARCHAR(255),
    shipping_address JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 API Endpoints

### Authentication
```
POST /api/auth/register    # Register new user
POST /api/auth/login       # User login
GET  /api/auth/profile     # Get user profile
PUT  /api/auth/profile     # Update user profile
```

### Products
```
GET  /api/products         # Get all products
GET  /api/products/:id     # Get single product
GET  /api/products/search  # Search products
GET  /api/categories       # Get all categories
```

### Cart & Orders
```
GET  /api/cart            # Get user cart
POST /api/cart/add        # Add item to cart
PUT  /api/cart/update     # Update cart item
DEL  /api/cart/remove     # Remove from cart
POST /api/orders          # Create new order
GET  /api/orders          # Get user orders
```

### Payments
```
POST /api/payment/create-intent    # Create Stripe payment intent
POST /api/payment/confirm          # Confirm payment
GET  /api/payment/status/:id       # Get payment status
```

## 🎨 UI Components

### Component Library
- **ProductCard** - Displays product information with actions
- **CartItem** - Cart item with quantity controls
- **Header** - Navigation with search and user menu
- **Footer** - Site links and information
- **AuthForm** - Login/register form component
- **CheckoutForm** - Multi-step checkout process
- **LoadingSpinner** - Loading state indicator
- **Modal** - Reusable modal component

### Styling Guidelines
- Mobile-first responsive design
- Consistent color scheme and typography
- Hover effects and smooth transitions
- Accessible design with proper contrast ratios

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
# Build the project
npm run build

# Deploy to Vercel
npx vercel

# Or deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Backend (Heroku/Railway)
```bash
# Add Heroku remote
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set DATABASE_URL=your-postgres-url
heroku config:set JWT_SECRET=your-jwt-secret

# Deploy
git push heroku main
```

### Database (Railway/Supabase)
1. Create PostgreSQL database instance
2. Run migrations in production
3. Update connection string in environment variables

## 🧪 Testing

### Frontend Testing
```bash
# Run unit tests
npm test

# Run e2e tests with Cypress
npm run cypress:open
```

### Backend Testing
```bash
# Run API tests
npm test

# Run with coverage
npm run test:coverage
```

## 📈 Performance Optimization

### Frontend
- **Code Splitting**: Lazy loading for route components
- **Image Optimization**: WebP format with fallbacks
- **Caching**: Browser caching for static assets
- **Bundle Analysis**: Webpack bundle analyzer

### Backend
- **Database Indexing**: Optimized queries with proper indexes
- **Caching**: Redis for session and product caching
- **Rate Limiting**: API rate limiting middleware
- **Compression**: Gzip compression for responses

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for password security
- **Input Validation**: Comprehensive input sanitization
- **CORS Configuration**: Secure cross-origin requests
- **Rate Limiting**: Protection against brute force attacks
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Content Security Policy headers

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Follow ESLint configuration
- Use Prettier for code formatting
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- Stripe for secure payment processing
- Lucide for beautiful icons
- Open source community for inspiration

## 🐛 Known Issues

- [ ] Mobile menu occasionally doesn't close on route change
- [ ] Search results pagination needs optimization
- [ ] Image lazy loading on slow connections

## 🚧 Future Enhancements

- [ ] Admin dashboard for product management
- [ ] Email notifications for orders
- [ ] Social media login integration
- [ ] Product reviews and ratings system
- [ ] Advanced search with filters
- [ ] Inventory management system
- [ ] Multi-vendor marketplace support
- [ ] Progressive Web App (PWA) features

---

<div align="center">
  <p>Built with ❤️ for the modern web</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
