import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiEye, FiEdit2, FiX } from 'react-icons/fi';
import { fetchAllOrders, updateOrderStatus } from '../../redux/slices/orderSlice';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import Spinner from '../../components/Spinner';
import Pagination from '../../components/Pagination';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const dispatch = useDispatch();
  const { orders, loading, page, pages } = useSelector((s) => s.orders);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [editModal, setEditModal] = useState(null);
  const [editForm, setEditForm] = useState({ orderStatus: '', trackingNumber: '' });

  useEffect(() => {
    dispatch(fetchAllOrders({ page: currentPage, status: statusFilter }));
  }, [currentPage, statusFilter, dispatch]);

  const openEdit = (order) => {
    setEditModal(order._id);
    setEditForm({ orderStatus: order.orderStatus, trackingNumber: order.trackingNumber || '' });
  };

  const handleUpdate = () => {
    dispatch(updateOrderStatus({ id: editModal, data: editForm }));
    setEditModal(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>

      <div className="card mb-4">
        <div className="p-4 border-b border-gray-100 flex gap-2 flex-wrap">
          <button onClick={() => setStatusFilter('')} className={`badge cursor-pointer ${!statusFilter ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>All</button>
          {STATUSES.map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`badge cursor-pointer ${statusFilter === s ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>{s}</button>
          ))}
        </div>

        {loading ? <Spinner /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs text-gray-500">#{order._id.slice(-8).toUpperCase()}</td>
                    <td className="px-4 py-3 text-gray-900">{order.user?.name || 'N/A'}</td>
                    <td className="px-4 py-3 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-semibold">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-4 py-3"><OrderStatusBadge status={order.orderStatus} /></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link to={`/orders/${order._id}`} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><FiEye size={15} /></Link>
                        <button onClick={() => openEdit(order)} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"><FiEdit2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Pagination page={page} pages={pages} onPageChange={setCurrentPage} />

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Update Order</h2>
              <button onClick={() => setEditModal(null)} className="p-1 hover:bg-gray-100 rounded-lg"><FiX size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order Status</label>
                <select value={editForm.orderStatus} onChange={(e) => setEditForm({ ...editForm, orderStatus: e.target.value })} className="input-field">
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tracking Number</label>
                <input value={editForm.trackingNumber} onChange={(e) => setEditForm({ ...editForm, trackingNumber: e.target.value })} className="input-field" placeholder="Optional" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditModal(null)} className="btn-secondary flex-1">Cancel</button>
                <button onClick={handleUpdate} className="btn-primary flex-1">Update</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
