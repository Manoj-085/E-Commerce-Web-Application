const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc Get user cart
// @route GET /api/cart
const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name image price stock');
  if (!cart) return res.json({ items: [], totalPrice: 0 });
  res.json(cart);
};

// @desc Add/update item in cart
// @route POST /api/cart
const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  if (product.stock < quantity) return res.status(400).json({ message: 'Insufficient stock' });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = new Cart({ user: req.user._id, items: [] });

  const existingItem = cart.items.find((i) => i.product.toString() === productId);
  if (existingItem) {
    existingItem.quantity = quantity;
  } else {
    cart.items.push({ product: productId, quantity, price: product.price });
  }

  cart.calculateTotal();
  await cart.save();
  await cart.populate('items.product', 'name image price stock');
  res.json(cart);
};

// @desc Remove item from cart
// @route DELETE /api/cart/:productId
const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
  cart.calculateTotal();
  await cart.save();
  await cart.populate('items.product', 'name image price stock');
  res.json(cart);
};

// @desc Clear cart
// @route DELETE /api/cart
const clearCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (cart) {
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();
  }
  res.json({ message: 'Cart cleared' });
};

module.exports = { getCart, addToCart, removeFromCart, clearCart };
