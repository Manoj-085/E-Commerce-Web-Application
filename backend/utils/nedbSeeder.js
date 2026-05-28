const databases = require('../config/nedb');
const Product = require('../models/NedbProduct');

const products = [
  {
    name: 'iPhone 15 Pro',
    description: 'The latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
    price: 999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400',
    stock: 50,
    brand: 'Apple',
    isFeatured: true,
    rating: 4.8,
    numReviews: 124,
    discount: 5,
  },
  {
    name: 'Samsung Galaxy S24',
    description: 'Flagship Android phone with Galaxy AI, 200MP camera, and Snapdragon 8 Gen 3.',
    price: 899,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
    stock: 40,
    brand: 'Samsung',
    isFeatured: true,
    rating: 4.6,
    numReviews: 89,
    discount: 10,
  },
  {
    name: 'MacBook Pro 14"',
    description: 'Powerful laptop with M3 Pro chip, Liquid Retina XDR display, and all-day battery.',
    price: 1999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    stock: 25,
    brand: 'Apple',
    isFeatured: true,
    rating: 4.9,
    numReviews: 67,
    discount: 0,
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Industry-leading noise canceling headphones with 30-hour battery life.',
    price: 349,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock: 60,
    brand: 'Sony',
    isFeatured: false,
    rating: 4.7,
    numReviews: 203,
    discount: 15,
  },
  {
    name: 'Nike Air Max 270',
    description: 'Iconic sneakers with Max Air cushioning for all-day comfort and style.',
    price: 150,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    stock: 100,
    brand: 'Nike',
    isFeatured: true,
    rating: 4.5,
    numReviews: 312,
    discount: 20,
  },
  {
    name: 'Levi\'s 501 Original Jeans',
    description: 'Classic straight-fit jeans in premium denim. The original since 1873.',
    price: 89,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    stock: 150,
    brand: 'Levi\'s',
    isFeatured: false,
    rating: 4.4,
    numReviews: 445,
    discount: 0,
  },
  {
    name: 'The Psychology of Money',
    description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.',
    price: 18,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    stock: 200,
    brand: 'Harriman House',
    isFeatured: false,
    rating: 4.7,
    numReviews: 1243,
    discount: 10,
  },
  {
    name: 'Atomic Habits',
    description: 'Transform your life with tiny changes that deliver remarkable results.',
    price: 16,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400',
    stock: 150,
    brand: 'Celadon Books',
    isFeatured: true,
    rating: 4.8,
    numReviews: 2145,
    discount: 0,
  },
  {
    name: 'LEGO Classic Bundle',
    description: 'Creative building set with hundreds of colorful bricks for endless possibilities.',
    price: 49,
    category: 'Toys',
    image: 'https://images.unsplash.com/photo-1631524324486-5d50ec0ee7c3?w=400',
    stock: 80,
    brand: 'LEGO',
    isFeatured: false,
    rating: 4.6,
    numReviews: 567,
    discount: 5,
  },
  {
    name: 'Instant Pot Pro',
    description: 'Multi-cooker with 10 functions for quick, easy meals every night.',
    price: 129,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
    stock: 45,
    brand: 'Instant Pot',
    isFeatured: true,
    rating: 4.7,
    numReviews: 1876,
    discount: 12,
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat with carrying strap, perfect for any practice.',
    price: 35,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    stock: 120,
    brand: 'Liforme',
    isFeatured: false,
    rating: 4.5,
    numReviews: 432,
    discount: 8,
  },
  {
    name: 'MAC Fix+',
    description: 'Moisturizing setting spray that feels like a drink of water on your skin.',
    price: 30,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
    stock: 75,
    brand: 'MAC',
    isFeatured: true,
    rating: 4.6,
    numReviews: 1245,
    discount: 0,
  },
];

async function seedData() {
  try {
    console.log('🌱 Seeding NeDB with demo products...');
    
    // Clear existing products
    await new Promise((resolve, reject) => {
      databases.products.remove({}, { multi: true }, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // Insert all products
    for (const productData of products) {
      await Product.create(productData);
    }

    console.log(`✅ Successfully seeded ${products.length} products into NeDB`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedData();
