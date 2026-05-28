import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiPackage, FiArrowRight } from 'react-icons/fi';
import { fetchMyOrders } from '../redux/slices/orderSlice';
import OrderStatusBadge from '../components/OrderStatusBadge';
import Spinner from '../components/Spinner';

export default function Orders() {
  const dispatch = useDispatch();
  const { myOrders, loading } = useSelector((s) => s.orders);

  useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

  if (loading) return <Spinner />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">My Orders</h1>

      {myOrders.length === 0 ? (
        <div className="text-center py-16">
          <FiPackage size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
          <Link to="/products" className="btn-primary inline-block">Browse Products</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myOrders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-3">
                  <OrderStatusBadge status={order.orderStatus} />
                  <span className="font-bold text-gray-900">${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
                {order.orderItems.slice(0, 4).map((item, i) => (
                  <img key={i} src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg bg-gray-100 shrink-0" onError={(e) => { e.target.src = 'https://via.placeholder.com/56'; }} />
                ))}
                {order.orderItems.length > 4 && (
                  <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500 shrink-0">
                    +{order.orderItems.length - 4}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{order.orderItems.length} item{order.orderItems.length > 1 ? 's' : ''} · {order.paymentMethod}</p>
                <Link to={`/orders/${order._id}`} className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
                  View Details <FiArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
