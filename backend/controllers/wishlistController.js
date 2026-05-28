const Wishlist = require('../models/Wishlist');

const getWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products', 'name image price rating');
  res.json(wishlist || { products: [] });
};

const toggleWishlist = async (req, res) => {
  const { productId } = req.body;
  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) wishlist = new Wishlist({ user: req.user._id, products: [] });

  const idx = wishlist.products.indexOf(productId);
  if (idx > -1) {
    wishlist.products.splice(idx, 1);
  } else {
    wishlist.products.push(productId);
  }
  await wishlist.save();
  await wishlist.populate('products', 'name image price rating');
  res.json(wishlist);
};

module.exports = { getWishlist, toggleWishlist };
