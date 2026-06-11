import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../api/api";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSubscriptions = async () => {
    try {
      const res = await API.get("/subscriptions/my");
      setSubscriptions(res.data.subscriptions || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Please login first");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const pauseSubscription = async (id) => {
    try {
      const res = await API.put(`/subscriptions/${id}/pause`);
      toast.success(res.data.message);
      fetchSubscriptions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Pause failed");
    }
  };

  const resumeSubscription = async (id) => {
    try {
      const res = await API.put(`/subscriptions/${id}/resume`);
      toast.success(res.data.message);
      fetchSubscriptions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Resume failed");
    }
  };

  const deleteSubscription = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this subscription?"
    );
    if (!confirmDelete) return;

    try {
      const res = await API.delete(`/subscriptions/${id}`);
      toast.success(res.data.message);
      fetchSubscriptions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    try {
      const res = await API.put(`/subscriptions/${id}`, {
        quantity: newQuantity,
      });
      toast.success(res.data.message);
      fetchSubscriptions();
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  const totalMonthlyCost = subscriptions.reduce(
    (sum, sub) => sum + (sub.monthlyCost || 0),
    0
  );

  const activePlans = subscriptions.filter(
    (sub) => sub.status === "active"
  ).length;

  const milkData = Object.values(
    subscriptions.reduce((acc, sub) => {
      acc[sub.milkType] = acc[sub.milkType] || {
        name: sub.milkType,
        value: 0,
      };
      acc[sub.milkType].value += 1;
      return acc;
    }, {})
  );

  const costData = subscriptions.map((sub, index) => ({
    name: `${sub.milkType} ${index + 1}`,
    cost: sub.monthlyCost || 0,
  }));

  const COLORS = ["#10b981", "#38bdf8", "#f59e0b", "#ef4444"];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-900 dark:text-white">
        Loading your subscriptions...
      </div>
    );
  }

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-emerald-600 font-semibold">User Dashboard</p>

          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
            Your Milk Subscriptions
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mt-3">
            Manage subscriptions, track costs, pause delivery and view analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6">
            <p className="text-gray-500 dark:text-gray-400">Total Plans</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {subscriptions.length}
            </h2>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6">
            <p className="text-gray-500 dark:text-gray-400">Active Plans</p>
            <h2 className="text-3xl font-bold text-emerald-600 mt-2">
              {activePlans}
            </h2>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6">
            <p className="text-gray-500 dark:text-gray-400">Monthly Spend</p>
            <h2 className="text-3xl font-bold text-emerald-600 mt-2">
              ₹{totalMonthlyCost}
            </h2>
          </div>
        </div>

        {subscriptions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl">
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Milk Type Distribution
              </h2>

              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={milkData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    label
                  >
                    {milkData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-xl">
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Monthly Cost Comparison
              </h2>

              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={costData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="cost" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {subscriptions.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              No subscription found
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-3">
              Create your first milk subscription from the Subscribe page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {subscriptions.map((sub) => (
              <div
                key={sub._id}
                className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-7"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        sub.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {sub.status}
                    </span>

                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
                      🥛 {sub.milkType}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                      {sub.quantity} • {sub.timeSlot}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Monthly Cost
                    </p>
                    <h3 className="text-2xl font-extrabold text-emerald-600">
                      ₹{sub.monthlyCost}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
                  <p>📅 Start: {sub.startDate}</p>
                  <p>📍 City: {sub.location}</p>
                  <p>🏠 Address: {sub.address || "Not added"}</p>
                  <p>💳 Payment: {sub.paymentStatus}</p>
                  <p>🚚 Delivery: {sub.deliveryStatus}</p>
                  <p>📝 Note: {sub.notes || "No note"}</p>
                </div>

                <div className="mt-5">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    Delivery Days
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {sub.deliveryDays?.map((day) => (
                      <span
                        key={day}
                        className="bg-emerald-50 dark:bg-gray-800 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    Update Quantity
                  </p>

                  <select
                    value={sub.quantity}
                    onChange={(e) => updateQuantity(sub._id, e.target.value)}
                    className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                  >
                    <option value="500 ml">500 ml</option>
                    <option value="1 Liter">1 Liter</option>
                    <option value="2 Liter">2 Liter</option>
                  </select>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {sub.status === "active" ? (
                    <button
                      onClick={() => pauseSubscription(sub._id)}
                      className="bg-yellow-500 text-white py-3 rounded-xl font-semibold hover:bg-yellow-600"
                    >
                      Pause
                    </button>
                  ) : (
                    <button
                      onClick={() => resumeSubscription(sub._id)}
                      className="bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700"
                    >
                      Resume
                    </button>
                  )}

                  <button
                    onClick={() => updateQuantity(sub._id, sub.quantity)}
                    className="bg-sky-600 text-white py-3 rounded-xl font-semibold hover:bg-sky-700"
                  >
                    Save Edit
                  </button>

                  <button
                    onClick={() => deleteSubscription(sub._id)}
                    className="bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;