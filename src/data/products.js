export const categories = [
  {
    id: 'sweets',
    name: 'Traditional Sweets',
    description: 'Authentic Indian mithai made with pure ingredients',
    image: '/images/categories/sweets.jpg',
    icon: '🍯'
  },
  {
    id: 'snacks',
    name: 'Namkeen & Snacks',
    description: 'Crispy and delicious savory snacks',
    image: '/images/categories/snacks.jpg',
    icon: '🥨'
  },
  {
    id: 'dry-fruits',
    name: 'Dry Fruits & Nuts',
    description: 'Premium quality dry fruits and nuts',
    image: '/images/categories/dry-fruits.jpg',
    icon: '🥜'
  },
  {
    id: 'festival-special',
    name: 'Festival Specials',
    description: 'Special sweets for festivals and celebrations',
    image: '/images/categories/festival.jpg',
    icon: '🎊'
  },
  {
    id: 'gift-boxes',
    name: 'Gift Boxes',
    description: 'Beautiful gift boxes for special occasions',
    image: '/images/categories/gifts.jpg',
    icon: '🎁'
  },
  {
    id: 'beverages',
    name: 'Traditional Beverages',
    description: 'Refreshing traditional drinks and sherbets',
    image: '/images/categories/beverages.jpg',
    icon: '🥤'
  }
]

export const products = [
  // Traditional Sweets
  {
    id: 1,
    name: 'Kaju Katli',
    category: 'sweets',
    price: 450,
    originalPrice: 500,
    image: '/images/products/kaju-katli.jpg',
    description: 'Premium cashew fudge made with pure cashews and silver leaf',
    weight: '500g',
    ingredients: ['Cashews', 'Sugar', 'Ghee', 'Silver Leaf'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.8,
    reviews: 156,
    availability: 'in-stock'
  },
  {
    id: 2,
    name: 'Rasgulla',
    category: 'sweets',
    price: 200,
    originalPrice: 220,
    image: '/images/products/rasgulla.jpg',
    description: 'Soft and spongy cottage cheese balls in sugar syrup',
    weight: '500g',
    ingredients: ['Milk', 'Sugar', 'Cardamom'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.7,
    reviews: 203,
    availability: 'in-stock'
  },
  {
    id: 3,
    name: 'Gulab Jamun',
    category: 'sweets',
    price: 180,
    originalPrice: 200,
    image: '/images/products/gulab-jamun.jpg',
    description: 'Deep-fried milk dumplings soaked in rose-flavored sugar syrup',
    weight: '500g',
    ingredients: ['Milk Powder', 'Sugar', 'Rose Water', 'Ghee'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.9,
    reviews: 289,
    availability: 'in-stock'
  },
  {
    id: 4,
    name: 'Jalebi',
    category: 'sweets',
    price: 150,
    originalPrice: 170,
    image: '/images/products/jalebi.jpg',
    description: 'Crispy spiral-shaped sweet soaked in sugar syrup',
    weight: '500g',
    ingredients: ['All-purpose Flour', 'Sugar', 'Saffron', 'Ghee'],
    isVeg: true,
    isBestseller: false,
    isNew: false,
    rating: 4.6,
    reviews: 134,
    availability: 'in-stock'
  },
  {
    id: 5,
    name: 'Soan Papdi',
    category: 'sweets',
    price: 250,
    originalPrice: 280,
    image: '/images/products/soan-papdi.jpg',
    description: 'Flaky and crispy sweet made with gram flour and ghee',
    weight: '500g',
    ingredients: ['Gram Flour', 'Sugar', 'Ghee', 'Cardamom'],
    isVeg: true,
    isBestseller: false,
    isNew: true,
    rating: 4.5,
    reviews: 87,
    availability: 'in-stock'
  },

  // Namkeen & Snacks
  {
    id: 6,
    name: 'Bikaner Bhujia',
    category: 'snacks',
    price: 120,
    originalPrice: 140,
    image: '/images/products/bhujia.jpg',
    description: 'Famous crispy noodle-like snack made from gram flour and spices',
    weight: '400g',
    ingredients: ['Gram Flour', 'Spices', 'Oil', 'Salt'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.9,
    reviews: 445,
    availability: 'in-stock'
  },
  {
    id: 7,
    name: 'Aloo Bhujia',
    category: 'snacks',
    price: 100,
    originalPrice: 120,
    image: '/images/products/aloo-bhujia.jpg',
    description: 'Spicy potato-based crispy snack',
    weight: '400g',
    ingredients: ['Potato', 'Gram Flour', 'Spices', 'Oil'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.7,
    reviews: 234,
    availability: 'in-stock'
  },
  {
    id: 8,
    name: 'Dal Kachori',
    category: 'snacks',
    price: 80,
    originalPrice: 90,
    image: '/images/products/kachori.jpg',
    description: 'Crispy fried pastry stuffed with spiced lentil filling',
    weight: 'Per piece',
    ingredients: ['All-purpose Flour', 'Lentils', 'Spices', 'Oil'],
    isVeg: true,
    isBestseller: false,
    isNew: false,
    rating: 4.6,
    reviews: 167,
    availability: 'in-stock'
  },
  {
    id: 9,
    name: 'Mixture',
    category: 'snacks',
    price: 90,
    originalPrice: 100,
    image: '/images/products/mixture.jpg',
    description: 'Spicy mix of various fried ingredients and nuts',
    weight: '250g',
    ingredients: ['Various Lentils', 'Nuts', 'Spices', 'Oil'],
    isVeg: true,
    isBestseller: false,
    isNew: false,
    rating: 4.4,
    reviews: 98,
    availability: 'in-stock'
  },

  // Dry Fruits & Nuts
  {
    id: 10,
    name: 'Premium Almonds',
    category: 'dry-fruits',
    price: 800,
    originalPrice: 850,
    image: '/images/products/almonds.jpg',
    description: 'Premium quality Californian almonds',
    weight: '500g',
    ingredients: ['Almonds'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.8,
    reviews: 89,
    availability: 'in-stock'
  },
  {
    id: 11,
    name: 'Cashew Nuts',
    category: 'dry-fruits',
    price: 700,
    originalPrice: 750,
    image: '/images/products/cashews.jpg',
    description: 'Premium cashew nuts from Kerala',
    weight: '500g',
    ingredients: ['Cashew Nuts'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.7,
    reviews: 76,
    availability: 'in-stock'
  },
  {
    id: 12,
    name: 'Mixed Dry Fruits',
    category: 'dry-fruits',
    price: 600,
    originalPrice: 650,
    image: '/images/products/mixed-dry-fruits.jpg',
    description: 'Premium mix of almonds, cashews, raisins, and dates',
    weight: '500g',
    ingredients: ['Almonds', 'Cashews', 'Raisins', 'Dates'],
    isVeg: true,
    isBestseller: false,
    isNew: true,
    rating: 4.6,
    reviews: 54,
    availability: 'in-stock'
  },

  // Festival Specials
  {
    id: 13,
    name: 'Diwali Special Box',
    category: 'festival-special',
    price: 1200,
    originalPrice: 1400,
    image: '/images/products/diwali-box.jpg',
    description: 'Special Diwali gift box with assorted sweets and dry fruits',
    weight: '1kg',
    ingredients: ['Assorted Sweets', 'Dry Fruits', 'Nuts'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.9,
    reviews: 167,
    availability: 'in-stock'
  },
  {
    id: 14,
    name: 'Holi Special Gujiya',
    category: 'festival-special',
    price: 300,
    originalPrice: 350,
    image: '/images/products/gujiya.jpg',
    description: 'Traditional Holi sweet filled with khoya and dry fruits',
    weight: '500g',
    ingredients: ['All-purpose Flour', 'Khoya', 'Dry Fruits', 'Sugar'],
    isVeg: true,
    isBestseller: false,
    isNew: false,
    rating: 4.7,
    reviews: 93,
    availability: 'seasonal'
  },

  // Gift Boxes
  {
    id: 15,
    name: 'Premium Sweet Box',
    category: 'gift-boxes',
    price: 800,
    originalPrice: 900,
    image: '/images/products/premium-box.jpg',
    description: 'Elegant gift box with premium sweets for special occasions',
    weight: '750g',
    ingredients: ['Assorted Premium Sweets'],
    isVeg: true,
    isBestseller: true,
    isNew: false,
    rating: 4.8,
    reviews: 124,
    availability: 'in-stock'
  },
  {
    id: 16,
    name: 'Wedding Special Box',
    category: 'gift-boxes',
    price: 1500,
    originalPrice: 1700,
    image: '/images/products/wedding-box.jpg',
    description: 'Luxurious wedding gift box with premium sweets and dry fruits',
    weight: '1.5kg',
    ingredients: ['Premium Sweets', 'Dry Fruits', 'Silver Leaf'],
    isVeg: true,
    isBestseller: false,
    isNew: true,
    rating: 4.9,
    reviews: 78,
    availability: 'in-stock'
  },

  // Traditional Beverages
  {
    id: 17,
    name: 'Rose Sherbet',
    category: 'beverages',
    price: 150,
    originalPrice: 180,
    image: '/images/products/rose-sherbet.jpg',
    description: 'Refreshing rose-flavored traditional drink concentrate',
    weight: '750ml',
    ingredients: ['Rose Extract', 'Sugar', 'Natural Colors'],
    isVeg: true,
    isBestseller: false,
    isNew: false,
    rating: 4.5,
    reviews: 67,
    availability: 'in-stock'
  },
  {
    id: 18,
    name: 'Kulfi Falooda Mix',
    category: 'beverages',
    price: 200,
    originalPrice: 220,
    image: '/images/products/falooda-mix.jpg',
    description: 'Traditional falooda mix with kulfi flavor',
    weight: '200g',
    ingredients: ['Cornflour', 'Milk Powder', 'Cardamom', 'Pistachio'],
    isVeg: true,
    isBestseller: false,
    isNew: true,
    rating: 4.4,
    reviews: 43,
    availability: 'in-stock'
  }
]

export const featuredProducts = products.filter(product => product.isBestseller).slice(0, 8)
export const newProducts = products.filter(product => product.isNew).slice(0, 6)

export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.category === categoryId)
}

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}

export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase()
  return products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  )
}