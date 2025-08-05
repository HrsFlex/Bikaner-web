export const reviews = [
  // Kaju Katli reviews
  {
    id: 1,
    productId: 1,
    userName: 'Priya Sharma',
    userLocation: 'Civil Lines, Jabalpur',
    rating: 5,
    comment: 'Best kaju katli in Jabalpur! Pure taste and perfect texture. My family loves it.',
    date: '2024-01-15',
    verified: true,
    helpful: 12
  },
  {
    id: 2,
    productId: 1,
    userName: 'Rajesh Kumar',
    userLocation: 'Vijay Nagar, Jabalpur',
    rating: 5,
    comment: 'Excellent quality and fresh. Ordered for Diwali and everyone appreciated it.',
    date: '2024-01-10',
    verified: true,
    helpful: 8
  },
  {
    id: 3,
    productId: 1,
    userName: 'Sunita Agarwal',
    userLocation: 'Russell Chowk, Jabalpur',
    rating: 4,
    comment: 'Very good taste but slightly expensive. Worth it for the quality though.',
    date: '2024-01-08',
    verified: true,
    helpful: 5
  },

  // Rasgulla reviews
  {
    id: 4,
    productId: 2,
    userName: 'Amit Singh',
    userLocation: 'Napier Town, Jabalpur',
    rating: 5,
    comment: 'Soft and spongy rasgulla with perfect sweetness. Reminds me of Bengali sweets.',
    date: '2024-01-12',
    verified: true,
    helpful: 15
  },
  {
    id: 5,
    productId: 2,
    userName: 'Meera Gupta',
    userLocation: 'Sadar Bazaar, Jabalpur',
    rating: 5,
    comment: 'Fresh and delicious! Ordered multiple times and quality is consistent.',
    date: '2024-01-05',
    verified: true,
    helpful: 9
  },

  // Bikaner Bhujia reviews
  {
    id: 6,
    productId: 6,
    userName: 'Deepak Jain',
    userLocation: 'Madan Mahal, Jabalpur',
    rating: 5,
    comment: 'Authentic Bikaner bhujia taste! Crispy and perfectly spiced. Best in the city.',
    date: '2024-01-14',
    verified: true,
    helpful: 20
  },
  {
    id: 7,
    productId: 6,
    userName: 'Kavita Sharma',
    userLocation: 'Wright Town, Jabalpur',
    rating: 5,
    comment: 'My go-to snack! Always fresh and crunchy. Delivery is also very quick.',
    date: '2024-01-11',
    verified: true,
    helpful: 11
  },
  {
    id: 8,
    productId: 6,
    userName: 'Rohit Patel',
    userLocation: 'Gwarighat, Jabalpur',
    rating: 4,
    comment: 'Good quality bhujia. Packaging could be better but taste is excellent.',
    date: '2024-01-07',
    verified: true,
    helpful: 6
  },

  // Gulab Jamun reviews
  {
    id: 9,
    productId: 3,
    userName: 'Anita Verma',
    userLocation: 'Adhartal, Jabalpur',
    rating: 5,
    comment: 'Perfect gulab jamun! Soft, juicy, and not too sweet. Highly recommended.',
    date: '2024-01-13',
    verified: true,
    helpful: 14
  },
  {
    id: 10,
    productId: 3,
    userName: 'Vikram Singh',
    userLocation: 'Khamaria, Jabalpur',
    rating: 5,
    comment: 'Ordered for a party and guests loved it. Fresh and authentic taste.',
    date: '2024-01-09',
    verified: true,
    helpful: 7
  },

  // Premium Almonds reviews
  {
    id: 11,
    productId: 10,
    userName: 'Dr. Neha Agarwal',
    userLocation: 'Civil Lines, Jabalpur',
    rating: 5,
    comment: 'Premium quality almonds! Fresh and crunchy. Good for health conscious people.',
    date: '2024-01-16',
    verified: true,
    helpful: 10
  },
  {
    id: 12,
    productId: 10,
    userName: 'Mohan Lal',
    userLocation: 'Tilwaraghat, Jabalpur',
    rating: 4,
    comment: 'Good quality almonds but price is on higher side. Quality justifies the cost.',
    date: '2024-01-06',
    verified: true,
    helpful: 4
  },

  // Diwali Special Box reviews
  {
    id: 13,
    productId: 13,
    userName: 'Ravi Agarwal',
    userLocation: 'Panagar, Jabalpur',
    rating: 5,
    comment: 'Beautiful packaging and variety of sweets. Perfect for gifting during festivals.',
    date: '2024-01-04',
    verified: true,
    helpful: 18
  },
  {
    id: 14,
    productId: 13,
    userName: 'Sushma Jain',
    userLocation: 'Katni Road, Jabalpur',
    rating: 5,
    comment: 'Excellent gift box! All sweets were fresh and tasty. Great presentation.',
    date: '2024-01-02',
    verified: true,
    helpful: 13
  },

  // Dal Kachori reviews
  {
    id: 15,
    productId: 8,
    userName: 'Manish Dubey',
    userLocation: 'Bypass Road, Jabalpur',
    rating: 4,
    comment: 'Crispy kachori with good filling. Best enjoyed hot. Good taste overall.',
    date: '2024-01-17',
    verified: true,
    helpful: 8
  },

  // Rose Sherbet reviews
  {
    id: 16,
    productId: 17,
    userName: 'Pooja Sharma',
    userLocation: 'Lamhetaghat, Jabalpur',
    rating: 4,
    comment: 'Refreshing rose sherbet! Good for summer. Natural rose flavor is nice.',
    date: '2024-01-03',
    verified: true,
    helpful: 6
  }
]

export const getReviewsByProductId = (productId) => {
  return reviews.filter(review => review.productId === parseInt(productId))
}

export const getAverageRating = (productId) => {
  const productReviews = getReviewsByProductId(productId)
  if (productReviews.length === 0) return 0
  
  const total = productReviews.reduce((sum, review) => sum + review.rating, 0)
  return (total / productReviews.length).toFixed(1)
}

export const getReviewsCount = (productId) => {
  return getReviewsByProductId(productId).length
}

export const getRatingDistribution = (productId) => {
  const productReviews = getReviewsByProductId(productId)
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  
  productReviews.forEach(review => {
    distribution[review.rating]++
  })
  
  return distribution
}