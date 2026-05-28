require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { name: 'John Doe', email: 'john@example.com', password: 'user123', role: 'user' },
  { name: 'Jane Smith', email: 'jane@example.com', password: 'user123', role: 'user' },
];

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
    rating: 4.8,
    numReviews: 892,
    discount: 10,
  },
  {
    name: 'Atomic Habits',
    description: 'An easy and proven way to build good habits and break bad ones by James Clear.',
    price: 16,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400',
    stock: 180,
    brand: 'Avery',
    isFeatured: true,
    rating: 4.9,
    numReviews: 1204,
    discount: 5,
  },
  {
    name: 'Instant Pot Duo 7-in-1',
    description: 'Multi-use pressure cooker, slow cooker, rice cooker, steamer, and more.',
    price: 99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400',
    stock: 75,
    brand: 'Instant Pot',
    isFeatured: false,
    rating: 4.6,
    numReviews: 567,
    discount: 25,
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip, eco-friendly yoga mat with alignment lines. 6mm thick for joint support.',
    price: 45,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    stock: 120,
    brand: 'Manduka',
    isFeatured: false,
    rating: 4.5,
    numReviews: 234,
    discount: 0,
  },
  {
    name: 'Dyson V15 Detect',
    description: 'Cordless vacuum with laser dust detection and HEPA filtration.',
    price: 749,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    stock: 30,
    brand: 'Dyson',
    isFeatured: true,
    rating: 4.7,
    numReviews: 178,
    discount: 10,
  },
  {
    name: 'LEGO Technic Bugatti',
    description: 'Detailed replica of the Bugatti Chiron with 3,599 pieces. For ages 16+.',
    price: 449,
    category: 'Toys',
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400',
    stock: 20,
    brand: 'LEGO',
    isFeatured: false,
    rating: 4.9,
    numReviews: 89,
    discount: 0,
  },
];

const seedData = async () => {
  await connectDB();
  await User.deleteMany();
  await Product.deleteMany();

  // Hash passwords
  const hashedUsers = await Promise.all(
    users.map(async (u) => ({ ...u, password: await bcrypt.hash(u.password, 12) }))
  );
  await User.insertMany(hashedUsers);
  await Product.insertMany(products);

  console.log('✅ Data seeded successfully!');
  console.log('Admin: admin@example.com / admin123');
  console.log('User:  john@example.com / user123');
  process.exit();
};

seedData().catch((err) => { console.error(err); process.exit(1); });
