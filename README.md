# 🛍️ Catalog System

A complete mini catalog system built with Node.js, Express, TypeScript, React, and PostgreSQL. The system supports products with variants, types, and add-ons for food items.

## ✨ Features

### Backend (Node.js + Express + TypeScript)
- **Product Types Management**: Add, edit, delete product types (Food, Apparel, Electronics)
- **Product Management**: Full CRUD operations for products with images
- **Variant Management**: Add size, color, price, and stock variants to products
- **Add-ons System**: Create customizable add-ons for food items (extra cheese, toppings, etc.)
- **RESTful APIs**: Complete API endpoints for all operations
- **Database**: PostgreSQL with proper relationships and constraints

### Frontend (React + TypeScript)
- **Catalog Page**: Browse products grouped by type with filtering
- **Product Detail Page**: View product details, select variants, customize with add-ons
- **Admin Dashboard**: Manage product types, products, and add-ons
- **Image Upload**: Drag & drop or browse to upload product images
- **Responsive Design**: Modern UI with Tailwind CSS
- **Dynamic Pricing**: Real-time price calculation with variants and add-ons

## 🏗️ Architecture

```
├── backend/                 # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── database/       # Database schema and connection
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── types/          # TypeScript type definitions
│   └── package.json
├── frontend/               # React + TypeScript
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   └── types/          # TypeScript type definitions
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Clone and Setup
```bash
git clone <repository-url>
cd catalog-system
```

### 2. Database Setup
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database and user
CREATE DATABASE myprojectdb;
CREATE USER myuser WITH ENCRYPTED PASSWORD 'Praja@123';
GRANT ALL PRIVILEGES ON DATABASE myprojectdb TO myuser;
```

### 3. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
echo "DB_HOST=localhost" > .env
echo "DB_PORT=5433" >> .env
echo "DB_NAME=myprojectdb" >> .env
echo "DB_USER=myuser" >> .env
echo "DB_PASSWORD=Praja@123" >> .env
echo "PORT=3001" >> .env

# Setup database schema and seed data
npm run db:migrate
npm run seed

# Start development server
npm run dev
```

### 4. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Admin Dashboard**: http://localhost:3000/admin

## 📊 Database Schema

### Tables
1. **product_types**: Categories (Food, Apparel, Electronics)
2. **products**: Product information with type relationships
3. **variants**: Product variants (size, color, price, stock)
4. **add_ons**: Customizable options for food items

### Relationships
- Products belong to Product Types
- Variants belong to Products
- Add-ons belong to Product Types (Food only)

## 🔌 API Endpoints

### Product Types
- `GET /api/product-types` - List all product types
- `POST /api/product-types` - Create new product type
- `PUT /api/product-types/:id` - Update product type
- `DELETE /api/product-types/:id` - Delete product type

### Products
- `GET /api/products` - List all products with details
- `GET /api/products/type/:typeId` - List products by type
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Variants
- `POST /api/products/:id/variants` - Add variant to product

### Add-ons
- `POST /api/products/add-ons` - Create new add-on

### File Upload
- `POST /api/upload/image` - Upload single image
- `POST /api/upload/images` - Upload multiple images
- `DELETE /api/upload/image/:filename` - Delete uploaded image

## 🎯 Key Features Implementation

### 1. Product Variants
- **Size variants**: Small, Medium, Large for food items
- **Color variants**: Multiple colors for apparel and electronics
- **Price per variant**: Different pricing for each variant
- **Stock tracking**: Individual stock levels per variant
- **SKU generation**: Unique identifiers for each variant

### 2. Add-ons System (Food Items Only)
- **Extra Cheese**: +$2.50
- **Double Toppings**: +$3.00
- **Special Sauce**: +$1.50
- **Extra Large Size**: +$4.00
- **Gluten Free**: +$1.00

### 3. Dynamic Pricing
- Base price from selected variant
- Add-on prices calculated dynamically
- Real-time total price updates
- Clear price breakdown display

### 4. Product Filtering
- Filter by product type
- Browse all products
- Grouped display by category
- Visual type indicators

### 5. Image Upload System
- Drag & drop file upload
- Multiple image support (up to 5 images)
- File type validation (JPEG, PNG, GIF, WebP)
- File size limits (5MB per file)
- Automatic file naming with timestamps
- Image preview with delete functionality

## 🎨 UI/UX Features

### Catalog Page
- Product cards with images
- Type-based filtering
- Price range display
- Customization indicators
- Responsive grid layout

### Product Detail Page
- Large product images
- Variant selection (size/color)
- Add-on checkboxes for food items
- Real-time price calculation
- Stock information display
- SKU display

### Admin Dashboard
- Tabbed interface for different sections
- Modal forms for data entry
- Visual product type icons
- CRUD operations for all entities
- Form validation and error handling

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: pg (PostgreSQL client)
- **Validation**: Built-in validation
- **CORS**: Cross-origin resource sharing

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Hooks

### Development Tools
- **Package Manager**: npm
- **Build Tool**: Create React App
- **TypeScript Compiler**: tsc
- **Development Server**: nodemon
- **Code Formatting**: Prettier
- **Linting**: ESLint

## 📁 Project Structure

```
catalog-system/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   ├── connection.ts    # Database connection
│   │   │   ├── schema.sql       # Database schema
│   │   │   └── seed.ts          # Sample data
│   │   ├── routes/
│   │   │   ├── products.ts      # Product routes
│   │   │   └── productTypes.ts  # Product type routes
│   │   ├── services/
│   │   │   ├── productService.ts      # Product business logic
│   │   │   └── productTypeService.ts  # Product type business logic
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript definitions
│   │   └── index.ts             # Express app entry
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Header.tsx       # Navigation header
│   │   ├── pages/
│   │   │   ├── Catalog.tsx      # Product catalog
│   │   │   ├── ProductDetail.tsx # Product detail page
│   │   │   └── Admin.tsx        # Admin dashboard
│   │   ├── services/
│   │   │   └── api.ts           # API service layer
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript definitions
│   │   ├── App.tsx              # Main app component
│   │   └── index.tsx            # React entry point
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## 🚀 Deployment

### Backend Deployment
1. Build the TypeScript code: `npm run build`
2. Set production environment variables
3. Deploy to your preferred platform (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure environment variables for API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🎉 Features Completed

✅ **Backend APIs**: Complete CRUD operations for all entities  
✅ **Database Design**: Proper schema with relationships  
✅ **Product Variants**: Size, color, price, stock management  
✅ **Add-ons System**: Food item customization  
✅ **Frontend Catalog**: Product browsing with filtering  
✅ **Product Details**: Variant selection and add-on customization  
✅ **Admin Dashboard**: Full management interface  
✅ **Dynamic Pricing**: Real-time price calculations  
✅ **Responsive Design**: Mobile-friendly interface  
✅ **TypeScript**: Full type safety throughout  
✅ **Error Handling**: Comprehensive error management  
✅ **Sample Data**: Pre-populated with realistic products  

The catalog system is now complete and ready for production use! 🚀 #   F u l l - S t a c k - D e v e l o p e r -  
 