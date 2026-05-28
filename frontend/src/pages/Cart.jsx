import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { fetchCart, addToCart, removeFromCart } from '../redux/slices/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalPrice } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => { if (user) dispatch(fetchCart()); }, [user, dispatch]);

  const shipping = totalPrice > 50 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  if (!user) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <FiShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to view your cart</h2>
      <Link to="/login" className="btn-primary inline-block mt-4">Sign In</Link>
    </div>
  );

  if (items?.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <FiShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
      <p className="text-gray-500 mb-6">Add some products to get started</p>
      <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item._id} className="card p-4 flex gap-4">
              <Link to={`/products/${item.product?._id}`}>
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/80'; }}
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item.product?._id}`} className="font-semibold text-gray-900 hover:text-primary-600 line-clamp-2 text-sm">
                  {item.product?.name}
                </Link>
                <p className="text-primary-600 font-bold mt-1">${item.price?.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => dispatch(addToCart({ productId: item.product?._id, quantity: Math.max(1, item.quantity - 1) }))}
                      className="px-2.5 py-1 hover:bg-gray-50 text-sm font-medium"
                    >−</button>
                    <span className="px-3 py-1 text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(addToCart({ productId: item.product?._id, quantity: item.quantity + 1 }))}
                      className="px-2.5 py-1 hover:bg-gray-50 text-sm font-medium"
                    >+</button>
                  </div>
                  <span className="text-sm text-gray-500">= ${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => dispatch(removeFromCart(item.product?._id))}
                className="text-gray-400 hover:text-red-500 transition-colors p-1 self-start"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="card p-6 h-fit sticky top-20">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            {totalPrice < 50 && (
              <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded-lg">
                Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
              </p>
            )}
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
          >
            Proceed to Checkout <FiArrowRight size={16} />
          </button>
          <Link to="/products" className="block text-center text-sm text-primary-600 hover:underline mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
