import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiHeadphones } from 'react-icons/fi';
import { fetchFeatured } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';

const categories = [
  { name: 'Electronics', icon: '💻', color: 'bg-blue-50 text-blue-600' },
  { name: 'Clothing', icon: '👕', color: 'bg-purple-50 text-purple-600' },
  { name: 'Books', icon: '📚', color: 'bg-yellow-50 text-yellow-600' },
  { name: 'Home & Garden', icon: '🏠', color: 'bg-green-50 text-green-600' },
  { name: 'Sports', icon: '⚽', color: 'bg-orange-50 text-orange-600' },
  { name: 'Beauty', icon: '💄', color: 'bg-pink-50 text-pink-600' },
  { name: 'Toys', icon: '🧸', color: 'bg-red-50 text-red-600' },
  { name: 'Food', icon: '🍎', color: 'bg-teal-50 text-teal-600' },
];

const features = [
  { icon: FiTruck, title: 'Free Shipping', desc: 'On orders over $50' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
  { icon: FiShield, title: 'Secure Payment', desc: '100% secure checkout' },
  { icon: FiHeadphones, title: '24/7 Support', desc: 'Always here to help' },
];

export default function Home() {
  const dispatch = useDispatch();
  const { featured, loading } = useSelector((s) => s.products);

  useEffect(() => { dispatch(fetchFeatured()); }, [dispatch]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl animate-slide-up">
            <span className="badge bg-white/20 text-white mb-4 inline-block">🔥 New Arrivals</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Shop the Latest<br />
              <span className="text-accent-500">Trends & Deals</span>
            </h1>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Discover thousands of products at unbeatable prices. From electronics to fashion, we've got everything you need.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors flex items-center gap-2">
                Shop Now <FiArrowRight />
              </Link>
              <Link to="/products?featured=true" className="border-2 border-white/50 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
                Featured Items
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="p-2.5 bg-primary-50 rounded-xl">
                  <Icon size={20} className="text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className={`${cat.color} rounded-xl p-4 text-center hover:scale-105 transition-transform cursor-pointer`}
            >
              <div className="text-2xl mb-1">{cat.icon}</div>
              <p className="text-xs font-medium leading-tight">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link to="/products?featured=true" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-accent-500 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-3xl font-bold mb-3">Special Offer — Up to 50% Off!</h2>
          <p className="text-orange-100 mb-6">Limited time deals on top brands. Don't miss out.</p>
          <Link to="/products?sort=price_asc" className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-xl hover:bg-orange-50 transition-colors inline-flex items-center gap-2">
            Grab the Deal <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
