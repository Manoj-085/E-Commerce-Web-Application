import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingCart, FiHeart, FiArrowLeft, FiStar, FiPackage, FiTruck } from 'react-icons/fi';
import { fetchProductById, addReview } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import Spinner from '../components/Spinner';
import StarRating from '../components/StarRating';

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: product, loading } = useSelector((s) => s.products);
  const { user } = useSelector((s) => s.auth);
  const { products: wishlist } = useSelector((s) => s.wishlist);
  const [qty, setQty] = useState(1);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const isWishlisted = wishlist?.some((p) => (p._id || p) === id);
  const discountedPrice = product?.discount
    ? product.price - (product.price * product.discount) / 100
    : product?.price;

  useEffect(() => { dispatch(fetchProductById(id)); }, [id, dispatch]);

  const handleAddToCart = () => {
    if (!user) { window.location.href = '/login'; return; }
    dispatch(addToCart({ productId: id, quantity: qty }));
  };

  const handleReview = (e) => {
    e.preventDefault();
    dispatch(addReview({ id, data: review }));
    setShowReviewForm(false);
    setReview({ rating: 5, comment: '' });
  };

  if (loading) return <Spinner size="lg" />;
  if (!product) return <div className="text-center py-16 text-gray-500">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm">
        <FiArrowLeft size={16} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        {/* Image */}
        <div className="relative">
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://via.placeholder.com/600'; }} />
          </div>
          {product.discount > 0 && (
            <span className="absolute top-4 left-4 badge bg-red-500 text-white text-sm px-3 py-1">-{product.discount}% OFF</span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {product.brand && <p className="text-sm text-gray-400 uppercase tracking-wide mb-2">{product.brand}</p>}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <StarRating rating={Math.round(product.rating)} size={18} />
            <span className="text-gray-600 text-sm">{product.rating?.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-4xl font-bold text-gray-900">${discountedPrice?.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="text-xl text-gray-400 line-through">${product.price.toFixed(2)}</span>
            )}
          </div>

          <span className={`badge w-fit mb-4 ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-gray-50 text-lg font-medium">−</button>
              <span className="px-4 py-2 font-semibold">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-3 py-2 hover:bg-gray-50 text-lg font-medium">+</button>
            </div>
            <button onClick={handleAddToCart} disabled={product.stock === 0} className="btn-primary flex items-center gap-2 flex-1 justify-center">
              <FiShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={() => { if (!user) { window.location.href = '/login'; return; } dispatch(toggleWishlist(id)); }}
              className={`p-3 rounded-lg border transition-colors ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-500'}`}
            >
              <FiHeart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FiTruck className="text-primary-600" /> Free shipping over $50
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FiPackage className="text-primary-600" /> 30-day returns
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>
          {user && (
            <button onClick={() => setShowReviewForm(!showReviewForm)} className="btn-primary text-sm py-2">
              Write a Review
            </button>
          )}
        </div>

        {showReviewForm && (
          <form onSubmit={handleReview} className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <StarRating rating={review.rating} onRate={(r) => setReview({ ...review, rating: r })} size={24} />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
              <textarea
                value={review.comment}
                onChange={(e) => setReview({ ...review, comment: e.target.value })}
                className="input-field"
                rows={3}
                placeholder="Share your experience..."
                required
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary text-sm py-2">Submit Review</button>
              <button type="button" onClick={() => setShowReviewForm(false)} className="btn-secondary text-sm py-2">Cancel</button>
            </div>
          </form>
        )}

        {product.reviews?.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {product.reviews?.map((r) => (
              <div key={r._id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-semibold text-sm">{r.name[0]}</span>
                    </div>
                    <span className="font-medium text-sm text-gray-900">{r.name}</span>
                  </div>
                  <StarRating rating={r.rating} size={14} />
                </div>
                <p className="text-gray-600 text-sm">{r.comment}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
