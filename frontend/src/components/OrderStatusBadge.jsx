const statusConfig = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Processing: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

export default function OrderStatusBadge({ status }) {
  return (
    <span className={`badge ${statusConfig[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
}
