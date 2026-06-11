import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import API from "../api/api";

function Tracking() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [eta, setEta] = useState(18);
  const [progress, setProgress] = useState(42);

  const fetchSubscription = async () => {
    try {
      const res = await API.get("/subscriptions/my");
      const list = res.data.subscriptions || [];
      setSubscription(list[list.length - 1] || null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Please login first");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => (prev > 5 ? prev - 1 : prev));
      setProgress((prev) => (prev < 90 ? prev + 3 : prev));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const todayBill = subscription?.monthlyCost
    ? Math.round(subscription.monthlyCost / 30)
    : 0;

  const routeSteps = useMemo(
    () => [
      {
        title: "Order Confirmed",
        time: "5:50 AM",
        status: "Completed",
        icon: "🧾",
      },
      {
        title: "Milk Packed",
        time: "6:05 AM",
        status: "Completed",
        icon: "🥛",
      },
      {
        title: "Out for Delivery",
        time: "6:35 AM",
        status: "Active",
        icon: "🚚",
      },
      {
        title: "Delivered",
        time: subscription?.timeSlot || "6 AM - 8 AM",
        status: "Pending",
        icon: "📍",
      },
    ],
    [subscription]
  );

  const notifyUser = () => {
    toast.success("You will be notified when delivery is nearby!");
  };

  const refreshTracking = () => {
    fetchSubscription();
    toast.success("Tracking refreshed");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-900 dark:text-white">
        Loading tracking details...
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="min-h-screen px-8 pt-24">
        <div className="max-w-4xl mx-auto bg-yellow-100 text-yellow-800 rounded-3xl p-8">
          ⚠️ No active subscription found. Please create a subscription first.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-8 pt-24 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-emerald-600 font-semibold">
              Real-time Delivery Tracking
            </p>

            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
              Your Milk Delivery is on the Way
            </h1>

            <p className="text-gray-600 dark:text-gray-300 mt-3">
              Tracking your latest saved subscription from MongoDB.
            </p>
          </div>

          <button
            onClick={refreshTracking}
            className="bg-white dark:bg-gray-900 border dark:border-gray-700 text-gray-800 dark:text-white px-5 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition"
          >
            🔄 Refresh Tracking
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-5">
            <p className="text-gray-500 dark:text-gray-400 text-sm">Status</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-2">
              {subscription.deliveryStatus || "scheduled"}
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-5">
            <p className="text-gray-500 dark:text-gray-400 text-sm">ETA</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {eta} min
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-5">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Today’s Bill
            </p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-2">
              ₹{todayBill}
            </h3>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-5">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Time Slot
            </p>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-2">
              {subscription.timeSlot}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8">
            <div className="flex justify-between items-start gap-5 mb-8">
              <div>
                <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
                  🚚 Live Delivery
                </span>

                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
                  {subscription.milkType} delivery for {subscription.location}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Address: {subscription.address || "Address not added"}
                </p>
              </div>

              <div className="hidden md:block text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Quantity
                </p>
                <h3 className="text-2xl font-extrabold text-emerald-600">
                  {subscription.quantity}
                </h3>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
                <span>Delivery progress</span>
                <span>{progress}%</span>
              </div>

              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-sky-500 h-4 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {routeSteps.map((step, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-5 text-center border ${
                    step.status === "Active"
                      ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-500"
                      : step.status === "Completed"
                      ? "bg-gray-50 dark:bg-gray-800 border-emerald-200"
                      : "bg-gray-50 dark:bg-gray-800 border-transparent"
                  }`}
                >
                  <div className="text-3xl mb-2">{step.icon}</div>

                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {step.title}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {step.time}
                  </p>

                  <span
                    className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
                      step.status === "Completed"
                        ? "bg-emerald-100 text-emerald-700"
                        : step.status === "Active"
                        ? "bg-sky-100 text-sky-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl bg-gray-950 p-7 text-white overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Route Simulation</h3>
                <span className="text-emerald-300 text-sm">
                  Dairy Hub → {subscription.location}
                </span>
              </div>

              <div className="relative h-48 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800">
                <div className="absolute top-1/2 left-[10%] right-[10%] h-1 bg-gradient-to-r from-emerald-500 to-sky-500" />

                <div className="absolute left-[8%] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center shadow-lg">
                  🏠
                </div>

                <div
                  className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-sky-500 flex items-center justify-center shadow-lg animate-pulse transition-all duration-700"
                  style={{ left: `${Math.min(progress, 80)}%` }}
                >
                  🚚
                </div>

                <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg">
                  📍
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Delivery Partner
              </h3>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 text-white flex items-center justify-center text-xl font-bold">
                  R
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {subscription.assignedDeliveryPartner?.name ||
                      "Rahul Kumar"}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Verified DairyFlow Partner
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-gray-600 dark:text-gray-300">
                <p>
                  📞{" "}
                  {subscription.assignedDeliveryPartner?.phone ||
                    "+91 98XXXXXX21"}
                </p>
                <p>⭐ Rating: 4.8/5</p>
                <p>
                  🥛 Carrying: {subscription.milkType} -{" "}
                  {subscription.quantity}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-sky-500 text-white rounded-3xl shadow-xl p-6">
              <h3 className="text-xl font-bold mb-3">Delivery Summary</h3>

              <div className="space-y-3 text-sm">
                <p>📍 City: {subscription.location}</p>
                <p>🏠 Address: {subscription.address || "Not added"}</p>
                <p>💳 Payment: {subscription.paymentStatus}</p>
                <p>📦 Subscription: {subscription.status}</p>
                <p>📝 Note: {subscription.notes || "No note added"}</p>
              </div>
            </div>

            <button
              onClick={notifyUser}
              className="w-full bg-emerald-600 text-white px-6 py-4 rounded-2xl font-semibold hover:bg-emerald-700 hover:scale-105 transition"
            >
              🔔 Notify Me When Nearby
            </button>

            <button
              onClick={() => toast.success("Opening call option...")}
              className="w-full border border-emerald-500 text-emerald-600 dark:text-emerald-400 px-6 py-4 rounded-2xl font-semibold hover:bg-emerald-600 hover:text-white transition"
            >
              📞 Contact Partner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tracking;