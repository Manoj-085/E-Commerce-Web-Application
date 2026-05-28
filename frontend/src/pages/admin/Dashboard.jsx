import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingBag, FiDollarSign, FiUsers, FiPackage, FiTrendingUp } from 'react-icons/fi';
import { fetchAnalytics } from '../../redux/slices/orderSlice';
import api from '../../services/api';
import { useState } from 'react';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import Spinner from '../../components/Spinner';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { analytics, loading } = useSelector((s) => s.orders);
  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    dispatch(fetchAnalytics());
    api.get('/users').then((r) => setUserCount(r.data.total)).catch(() => {});
    api.get('/products').then((r) => setProductCount(r.data.total)).catch(() => {});
  }, [dispatch]);

  if (loading || !analytics) return <Spinner />;

  const statusMap = Object.fromEntries(analytics.ordersByStatus.map((s) => [s._id, s.count]));

  const stats = [
    { label: 'Total Revenue', value: `$${analytics.totalRevenue.toFixed(2)}`, icon: FiDollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Total Orders', value: analytics.totalOrders, icon: FiShoppingBag, color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Users', value: userCount, icon: FiUsers, color: 'bg-purple-50 text-purple-600' },
    { label: 'Total Products', value: productCount, icon: FiPackage, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">{label}</p>
              <div className={`p-2 rounded-lg ${color}`}><Icon size={18} /></div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Order Status */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><FiTrendingUp size={18} /> Orders by Status</h2>
          <div className="space-y-3">
            {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
              <div key={status} className="flex items-center justify-between">
                <OrderStatusBadge status={status} />
                <span className="font-semibold text-gray-900">{statusMap[status] || 0}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Sales */}
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Monthly Sales</h2>
          <div className="space-y-2">
            {analytics.monthlySales.slice(-6).map((m) => {
              const monthName = new Date(m._id.year, m._id.month - 1).toLocaleString('default', { month: 'short', year: '2-digit' });
              const maxRevenue = Math.max(...analytics.monthlySales.map((s) => s.revenue));
              const pct = maxRevenue > 0 ? (m.revenue / maxRevenue) * 100 : 0;
              return (
                <div key={`${m._id.year}-${m._id.month}`} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-12">{monthName}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 w-16 text-right">${m.revenue.toFixed(0)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-900 mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Order ID</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {analytics.recentOrders.map((order) => (
                <tr key={order._id}>
                  <td className="py-3 font-mono text-xs text-gray-500">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="py-3 text-gray-900">{order.user?.name || 'N/A'}</td>
                  <td className="py-3 font-semibold">${order.totalAmount.toFixed(2)}</td>
                  <td className="py-3"><OrderStatusBadge status={order.orderStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
