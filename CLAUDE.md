# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a fully functional e-commerce website for "Bikaner" - a premium sweet shop in Jabalpur, Madhya Pradesh. The project is inspired by the Bikanervala website structure and includes complete online ordering functionality with cart management, checkout process, and responsive design.

## Technology Stack

- **Frontend**: React 18.2+ with functional components and hooks
- **Routing**: React Router DOM v6.8+
- **Styling**: Tailwind CSS v3.x with custom components
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for smooth transitions
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: React Context API for cart management
- **Storage**: localStorage for cart persistence

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # Main navigation with cart, search, mobile menu
│   ├── Footer.jsx       # Site footer with links and contact info
│   └── ProductCard.jsx  # Product display card with add to cart
├── pages/               # Route-level components
│   ├── Home.jsx         # Homepage with hero, categories, featured products
│   ├── Products.jsx     # Product listing with filters and search
│   ├── ProductDetail.jsx # Individual product page with full details
│   ├── Cart.jsx         # Shopping cart with quantity management
│   ├── Checkout.jsx     # Multi-step checkout process
│   ├── About.jsx        # Company story and values
│   └── Contact.jsx      # Contact form and business information
├── context/             # React Context providers
│   └── CartContext.jsx  # Shopping cart state management
├── data/                # Static data and mock APIs
│   └── products.js      # Product catalog with 18 products across 6 categories
├── styles/              # CSS and styling
│   └── index.css        # Main CSS with Tailwind and custom utilities
└── utils/               # Utility functions (for future use)
```

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Key Features Implemented

### E-commerce Functionality
- **Product Catalog**: 18 products across 6 categories (sweets, snacks, dry fruits, etc.)
- **Shopping Cart**: Add/remove items, quantity management, persistent storage
- **Checkout Process**: 3-step checkout (delivery info, payment, review)
- **Product Search**: Search functionality across product names and descriptions
- **Category Filtering**: Filter products by category and price range
- **Product Details**: Individual product pages with image gallery, reviews, ingredients

### User Interface
- **Responsive Design**: Mobile-first approach, works on all device sizes
- **Modern UI**: Clean, professional design with orange/red color scheme
- **Interactive Elements**: Hover effects, smooth transitions, loading states
- **Navigation**: Sticky header, mobile hamburger menu, breadcrumbs
- **Form Handling**: Contact forms, checkout forms with validation

### Jabalpur-Specific Features
- **Local Delivery**: Delivery areas within Jabalpur city limits
- **Regional Context**: Addresses, phone numbers, business hours for Jabalpur
- **Local Branding**: Focused on Madhya Pradesh sweet shop culture
- **Delivery Information**: Free delivery above ₹500, same-day delivery options

### Business Logic
- **Cart Persistence**: Cart items saved to localStorage
- **Order Management**: Complete order flow from cart to confirmation
- **Inventory Display**: Stock status and availability indicators
- **Pricing**: Original price, discounted price, savings calculation
- **Delivery Calculation**: Dynamic delivery fee based on order value

## Data Structure

### Products Schema
```javascript
{
  id: number,
  name: string,
  category: string,        // 'sweets', 'snacks', 'dry-fruits', etc.
  price: number,           // Current price in rupees
  originalPrice: number,   // Original price (for discounts)
  image: string,          // Product image URL
  description: string,     // Product description
  weight: string,         // Weight/quantity information
  ingredients: array,      // List of ingredients
  isVeg: boolean,         // Vegetarian indicator
  isBestseller: boolean,  // Bestseller badge
  isNew: boolean,         // New product badge
  rating: number,         // Customer rating (1-5)
  reviews: number,        // Number of reviews
  availability: string    // 'in-stock', 'out-of-stock', 'seasonal'
}
```

### Categories Available
1. **Traditional Sweets** - Kaju Katli, Rasgulla, Gulab Jamun, etc.
2. **Namkeen & Snacks** - Bikaner Bhujia, Aloo Bhujia, Dal Kachori
3. **Dry Fruits & Nuts** - Premium Almonds, Cashews, Mixed Dry Fruits
4. **Festival Specials** - Diwali boxes, Holi Gujiya, seasonal items
5. **Gift Boxes** - Premium gift packaging for occasions
6. **Traditional Beverages** - Rose Sherbet, Kulfi Falooda Mix

## Styling Guidelines

### Color Scheme
- **Primary Orange**: #ff6b35 (main CTA buttons, accents)
- **Primary Red**: #dc2626 (gradients, secondary actions)
- **Gold Accent**: #d4a574 (premium product highlights)
- **Text Colors**: #1f2937 (dark), #6b7280 (light)
- **Background**: #f9fafb (light sections), #ffffff (cards)

### Typography
- **Headings**: 'Playfair Display' serif font for elegance
- **Body Text**: 'Inter' sans-serif for readability
- **Font Weights**: 300, 400, 500, 600, 700 available

### Component Classes
- `.btn` - Base button styling
- `.btn-primary` - Primary orange buttons
- `.btn-secondary` - Outlined buttons
- `.card` - White cards with shadow and hover effects
- `.product-card` - Specialized product display cards
- `.form-input` - Styled form inputs with focus states

## State Management

### Cart Context
The cart uses React Context and localStorage for persistence:

```javascript
// Cart actions available
addToCart(product, quantity)      // Add item to cart
removeFromCart(productId)         // Remove item completely
updateQuantity(productId, qty)    // Update item quantity
clearCart()                       // Empty entire cart
getCartTotal()                    // Calculate total price
getCartItemsCount()              // Get total item count
```

## Responsive Breakpoints
- **Mobile**: < 640px (single column layouts)
- **Tablet**: 640px - 1024px (2-3 column grids)
- **Desktop**: > 1024px (4+ column grids, sidebar layouts)

## Performance Optimizations
- Lazy loading for product images
- Debounced search functionality
- Optimized re-renders with React.memo and useCallback where needed
- Efficient state updates in cart context
- CSS-only animations for better performance

## Future Enhancement Ideas
- User authentication and accounts
- Order history and tracking
- Payment gateway integration (Razorpay, PayU)
- Admin panel for product management
- Reviews and ratings system
- Wishlist functionality
- Real-time inventory management
- SMS/Email notifications
- Multi-language support (Hindi)

## Local Development Notes
- The project uses placeholder images from Unsplash
- All phone numbers and addresses are fictional but realistic for Jabalpur
- Payment functionality is simulated (no real payments processed)
- Order confirmation is handled locally (no backend integration)

## Deployment Considerations
- Build the project with `npm run build`
- The `dist` folder contains production-ready files
- Requires a web server for routing (use history mode)
- Environment variables can be added for API endpoints
- Images should be optimized and hosted on CDN for production

## Business Context
- Target customers: Families, gift buyers, festival shoppers in Jabalpur
- Order types: Individual orders, bulk orders, gift packages
- Delivery model: Local delivery within Jabalpur city limits
- Business hours: 9 AM - 9 PM (extended during festivals)
- Specialties: Traditional Indian sweets, Bikaner-style snacks, premium dry fruits