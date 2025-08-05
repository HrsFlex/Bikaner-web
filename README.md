# Bikaner Sweet Shop - E-commerce Website

A modern, fully functional e-commerce website for Bikaner Sweet Shop in Jabalpur, Madhya Pradesh. Built with React and Tailwind CSS, featuring a complete online ordering system with cart management and checkout process.

## 🍯 Features

### E-commerce Functionality
- **Product Catalog**: 18+ products across 6 categories
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout Process**: 3-step checkout with delivery and payment options
- **Product Search**: Real-time search across products
- **Category Filtering**: Filter by category, price range, and product features
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### Local Business Focus
- **Jabalpur-Specific**: Local delivery areas and contact information
- **Traditional Products**: Authentic Indian sweets and snacks
- **Festival Specials**: Seasonal products and gift boxes
- **Same-day Delivery**: Quick delivery options within city limits

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Modern web browser

### Installation

1. **Clone or download the project**
   ```bash
   cd Bikaner-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - The site will automatically reload when you make changes

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📱 Product Categories

1. **Traditional Sweets** - Kaju Katli, Rasgulla, Gulab Jamun, Jalebi
2. **Namkeen & Snacks** - Bikaner Bhujia, Aloo Bhujia, Dal Kachori
3. **Dry Fruits & Nuts** - Premium Almonds, Cashews, Mixed Dry Fruits
4. **Festival Specials** - Diwali gift boxes, Holi Gujiya
5. **Gift Boxes** - Elegant packaging for special occasions
6. **Traditional Beverages** - Rose Sherbet, Kulfi Falooda Mix

## 🛒 How to Use

### For Customers
1. **Browse Products**: Explore categories or use search
2. **Add to Cart**: Click "Add to Cart" on any product
3. **Manage Cart**: View cart, update quantities, remove items
4. **Checkout**: Enter delivery details and complete order
5. **Order Confirmation**: Receive order confirmation

### For Development
1. **Add Products**: Edit `src/data/products.js`
2. **Modify Styling**: Update `src/styles/index.css` and Tailwind classes
3. **Add Features**: Create new components in `src/components/`
4. **Update Content**: Modify page content in `src/pages/`

## 🎨 Design Features

### Visual Design
- **Color Scheme**: Warm orange and red tones representing traditional Indian sweets
- **Typography**: Playfair Display for headings, Inter for body text
- **Layout**: Clean, modern design with card-based components
- **Images**: Placeholder images from Unsplash (replace with actual product photos)

### User Experience
- **Mobile-First**: Responsive design that works on all devices
- **Fast Loading**: Optimized images and efficient React components
- **Intuitive Navigation**: Clear menu structure and breadcrumbs
- **Smooth Interactions**: Hover effects and transitions

## 🏪 Business Information

### Store Details
- **Location**: Gandhi Chowk, Civil Lines, Jabalpur, MP
- **Phone**: +91 9876543210, +91 9876543211
- **Email**: info@bikanerjabalpur.com
- **Hours**: Mon-Sat 9AM-9PM, Sun 10AM-8PM

### Delivery Areas
Civil Lines, Vijay Nagar, Russell Chowk, Napier Town, Sadar Bazaar, Madan Mahal, Wright Town, Gwarighat, Adhartal, Khamaria, and more areas in Jabalpur.

## 🔧 Technical Details

### Tech Stack
- **Frontend**: React 18.2+ with Hooks
- **Styling**: Tailwind CSS 3.x
- **Routing**: React Router DOM v6.8
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API

### Project Structure
```
src/
├── components/     # Reusable UI components
├── pages/         # Page components (routes)
├── context/       # React Context providers
├── data/          # Product data and mock APIs
├── styles/        # CSS and styling files
└── utils/         # Utility functions
```

### Key Components
- **Header**: Navigation with cart, search, mobile menu
- **ProductCard**: Product display with add to cart functionality
- **Cart**: Shopping cart with quantity management
- **Checkout**: Multi-step checkout process
- **ProductDetail**: Individual product pages

## 🌟 Features in Detail

### Shopping Cart
- Persistent storage (localStorage)
- Real-time total calculation
- Quantity increment/decrement
- Remove items functionality
- Free delivery threshold (₹500+)

### Checkout Process
1. **Delivery Information**: Name, phone, address, delivery timing
2. **Payment Method**: Cash on Delivery or Online Payment
3. **Order Review**: Final confirmation before placing order

### Product Management
- Category-based organization
- Price and discount display
- Stock availability status
- Customer ratings and reviews
- Ingredient information
- Vegetarian indicators

## 📞 Support

### For Users
- **Phone Orders**: +91 9876543210
- **WhatsApp**: +91 9876543211
- **Email**: orders@bikanerjabalpur.com
- **Store Visit**: 123, Gandhi Chowk, Civil Lines, Jabalpur

### For Developers
- Check `CLAUDE.md` for detailed technical documentation
- Review component files for implementation details
- Use browser developer tools for debugging
- Test on multiple devices and screen sizes

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **Traditional Hosting**: Upload `dist` folder to web server
- **CDN**: CloudFlare, AWS CloudFront for global distribution

### Before Going Live
1. Replace placeholder images with actual product photos
2. Update contact information and addresses
3. Set up real payment gateway integration
4. Add analytics and tracking codes
5. Test thoroughly on all devices

## 📈 Future Enhancements

- User authentication and accounts
- Order tracking and history
- Real payment gateway integration
- Admin panel for product management
- Customer reviews and ratings
- Wishlist functionality
- Email notifications
- Multi-language support

---

**Built with ❤️ for Bikaner Sweet Shop, Jabalpur**

*This is a demonstration e-commerce website. For actual business implementation, additional features like payment processing, order management, and backend integration would be required.*