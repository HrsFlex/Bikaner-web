#!/bin/bash

# Bikaner Sweet Shop Website Setup Script
echo "🍯 Setting up Bikaner Sweet Shop Website..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (version 16 or higher) first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are available"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOL
# Bikaner Sweet Shop Environment Variables
VITE_APP_NAME=Bikaner Sweet Shop
VITE_APP_DESCRIPTION=Premium Sweets & Snacks in Jabalpur
VITE_BUSINESS_PHONE=+919876543210
VITE_BUSINESS_WHATSAPP=+919876543211
VITE_BUSINESS_EMAIL=info@bikanerjabalpur.com
VITE_BUSINESS_ADDRESS=123, Gandhi Chowk, Civil Lines, Jabalpur, MP
VITE_ANALYTICS_ENABLED=true
EOL
    echo "✅ .env file created"
fi

# Create images directory and README
if [ ! -d "public/images" ]; then
    echo "📁 Creating images directory structure..."
    mkdir -p public/images/{categories,products}
    
    cat > public/images/README.md << EOL
# Images Directory

## Structure
- \`categories/\` - Category images (sweets.jpg, snacks.jpg, etc.)
- \`products/\` - Product images (kaju-katli.jpg, bhujia.jpg, etc.)

## Required Images
See \`src/data/products.js\` for complete list of required images.

## Image Guidelines
- Format: JPG or WebP
- Size: 800x600px for products, 1200x800px for categories
- File size: < 200KB per image
- Use descriptive filenames
EOL
    echo "✅ Images directory created"
fi

# Make sure the script is executable
chmod +x setup.sh

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next Steps:"
echo "1. Run 'npm run dev' to start the development server"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Add product images to public/images/ directories"
echo "4. Customize business information in .env file"
echo ""
echo "🛠️  Available Commands:"
echo "- npm run dev      # Start development server"
echo "- npm run build    # Build for production"
echo "- npm run preview  # Preview production build"
echo "- npm run lint     # Run code linting"
echo ""
echo "📚 Documentation:"
echo "- README.md        # Project overview and usage"
echo "- CLAUDE.md        # Technical documentation"
echo "- src/data/        # Product catalog and data"
echo ""
echo "🚀 Ready to launch your sweet business online!"