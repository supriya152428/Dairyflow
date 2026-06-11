import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import StatCard from "../Components/StatCard";

function AdminDashboard() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [subscriptions, setSubscriptions] = useState([]);

  const fetchSubscriptions = async () => {
    try {
      const res = await API.get("/subscriptions");
      setSubscriptions(res.data.subscriptions || []);
    } catch (error) {
      toast.error("Failed to fetch subscriptions");
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await API.put(`/subscriptions/${id}/delivery-status`, {
        deliveryStatus: newStatus,
      });

      toast.success(res.data.message);
      fetchSubscriptions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Status update failed");
    }
  };

  const filteredOrders = subscriptions.filter((sub) => {
    const matchesSearch =
      sub.location?.toLowerCase().includes(search.toLowerCase()) ||
      sub.milkType?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || sub.deliveryStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = subscriptions.reduce(
    (sum, sub) => sum + (sub.monthlyCost || 0),
    0
  );

  const activePlans = subscriptions.filter((sub) => sub.status === "active").length;

  return (
    <div className="min-h-screen px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Admin Dashboard
      </h1>

      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Manage real subscriptions, delivery status and revenue.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard icon="👥" title="Total Subscriptions" value={subscriptions.length} subtitle="From MongoDB" />
        <StatCard icon="🥛" title="Active Plans" value={activePlans} subtitle="Currently active" />
        <StatCard icon="🚚" title="Deliveries" value={subscriptions.length} subtitle="Scheduled today" />
        <StatCard icon="💰" title="Revenue" value={`₹${totalRevenue}`} subtitle="Estimated monthly" />
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-md p-6 overflow-x-auto">
        <div className="flex flex-col md:flex-row justify-between gap-4 md:items-center mb-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Real Subscription Orders
          </h2>

          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Search city or milk type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white px-4 py-2 rounded-xl"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white px-4 py-2 rounded-xl"
            >
              <option>All</option>
              <option>scheduled</option>
              <option>out for delivery</option>
              <option>delivered</option>
              <option>skipped</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 border-b dark:border-gray-700">
              <th className="py-3">Milk</th>
              <th>Quantity</th>
              <th>Location</th>
              <th>Monthly Cost</th>
              <th>Payment</th>
              <th>Delivery Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((sub) => (
              <tr
                key={sub._id}
                className="border-b dark:border-gray-700 text-gray-700 dark:text-gray-200"
              >
                <td className="py-4">{sub.milkType}</td>
                <td>{sub.quantity}</td>
                <td>{sub.location}</td>
                <td>₹{sub.monthlyCost}</td>
                <td>{sub.paymentStatus}</td>
                <td>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                    {sub.deliveryStatus}
                  </span>
                </td>
                <td>
                  <select
                    value={sub.deliveryStatus}
                    onChange={(e) => updateStatus(sub._id, e.target.value)}
                    className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white px-3 py-2 rounded-xl"
                  >
                    <option value="scheduled">scheduled</option>
                    <option value="out for delivery">out for delivery</option>
                    <option value="delivered">delivered</option>
                    <option value="skipped">skipped</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredOrders.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No matching subscriptions found.
          </p>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;