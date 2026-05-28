import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiArrowLeft, FiPackage, FiTruck, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';
import { fetchOrderById, cancelOrder } from '../redux/slices/orderSlice';
import OrderStatusBadge from '../components/OrderStatusBadge';
import Spinner from '../components/Spinner';

const statusSteps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
const statusIcons = { Pending: FiClock, Processing: FiPackage, Shipped: FiTruck, Delivered: FiCheckCircle, Cancelled: FiXCircle };

export default function OrderDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: order, loading } = useSelector((s) => s.orders);

  useEffect(() => { dispatch(fetchOrderById(id)); }, [id, dispatch]);

  if (loading) return <Spinner />;
  if (!order) return <div className="text-center py-16 text-gray-500">Order not found</div>;

  const currentStep = statusSteps.indexOf(order.orderStatus);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/orders" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm">
        <FiArrowLeft size={16} /> Back to Orders
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
          <p className="text-gray-500 text-sm mt-1">#{order._id.slice(-8).toUpperCase()} · {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="flex items-center gap-3">
          <OrderStatusBadge status={order.orderStatus} />
          {['Pending', 'Processing'].includes(order.orderStatus) && (
            <button onClick={() => dispatch(cancelOrder(id))} className="btn-danger text-sm py-2">Cancel Order</button>
          )}
        </div>
      </div>

      {/* Progress Tracker */}
      {order.orderStatus !== 'Cancelled' && (
        <div className="card p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Order Progress</h2>
          <div className="flex items-center">
            {statusSteps.map((status, i) => {
              const Icon = statusIcons[status];
              const done = i <= currentStep;
              return (
                <div key={status} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${done ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                      <Icon size={18} />
                    </div>
                    <p className={`text-xs mt-1 font-medium ${done ? 'text-primary-600' : 'text-gray-400'}`}>{status}</p>
                  </div>
                  {i < statusSteps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 rounded ${i < currentStep ? 'bg-primary-600' : 'bg-gray-200'}`} />
                  )}
                </div>
              );
            })}
          </div>
          {order.trackingNumber && (
            <p className="text-sm text-gray-600 mt-4">Tracking: <span className="font-semibold">{order.trackingNumber}</span></p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Shipping */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-3">Shipping Address</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p className="font-medium text-gray-900">{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            <p>{order.shippingAddress.country}</p>
            <p>{order.shippingAddress.phone}</p>
          </div>
        </div>

        {/* Payment */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-3">Payment Info</h3>
          <div className="text-sm text-gray-600 space-y-2">
            <div className="flex justify-between"><span>Method</span><span className="font-medium text-gray-900">{order.paymentMethod}</span></div>
            <div className="flex justify-between"><span>Status</span>
              <span className={`font-medium ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'}`}>{order.paymentStatus}</span>
            </div>
            <div className="flex justify-between"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-gray-900 border-t border-gray-100 pt-2">
              <span>Total</span><span>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="card p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Order Items</h3>
        <div className="space-y-3">
          {order.orderItems.map((item, i) => (
            <div key={i} className="flex gap-3 items-center">
              <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg bg-gray-100" onError={(e) => { e.target.src = 'https://via.placeholder.com/56'; }} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm line-clamp-1">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
              </div>
              <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
