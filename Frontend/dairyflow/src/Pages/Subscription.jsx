import { useState } from "react";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext";
import API from "../api/api";

function Subscription() {
  const { selectedPlan } = useApp();

  const planNames = {
    1: "Cow Milk",
    2: "Buffalo Milk",
    3: "Toned Milk",
  };

  const planPrices = {
    "Cow Milk": 50,
    "Buffalo Milk": 60,
    "Toned Milk": 45,
  };

  const quantityMultiplier = {
    "500 ml": 0.5,
    "1 Liter": 1,
    "2 Liter": 2,
  };

  const [milkType, setMilkType] = useState(planNames[selectedPlan] || "");
  const [quantity, setQuantity] = useState("1 Liter");
  const [startDate, setStartDate] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [available, setAvailable] = useState(null);
  const [notes, setNotes] = useState("");

  const monthlyCost =
    milkType && selectedDays.length
      ? Math.round(
          planPrices[milkType] *
            quantityMultiplier[quantity] *
            selectedDays.length *
            4
        )
      : 0;

  const todayBill = milkType
    ? Math.round(planPrices[milkType] * quantityMultiplier[quantity])
    : 0;

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const checkLocation = () => {
    const serviceAreas = ["Noida", "Delhi", "Ghaziabad", "Gurgaon", "Lucknow"];

    if (!location.trim()) return toast.error("Please enter your city");

    const isAvailable = serviceAreas.some(
      (area) => area.toLowerCase() === location.toLowerCase()
    );

    setAvailable(isAvailable);

    isAvailable
      ? toast.success("Delivery is available in your area!")
      : toast.error("Sorry, delivery is not available here yet");
  };

  const saveSubscription = async () => {
    if (!milkType) return toast.error("Please choose a milk type");
    if (!startDate) return toast.error("Please select a start date");
    if (selectedDays.length === 0)
      return toast.error("Please select delivery days");
    if (available !== true)
      return toast.error("Please check an available location first");

    try {
      const subscriptionData = {
        milkType,
        quantity,
        deliveryDays: selectedDays,
        startDate,
        location,
        address,
        monthlyCost,
        timeSlot: "6 AM - 8 AM",
        paymentStatus: "pending",
        deliveryStatus: "scheduled",
        pauseDates: [],
        notes,
      };

      const res = await API.post("/subscriptions/create", subscriptionData);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Subscription failed");
    }
  };

  return (
    <div className="min-h-screen px-8 py-14">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-emerald-600 font-semibold">🥛 Create Subscription</p>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
            Customize Your DairyFlow Plan
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-3">
            Choose milk type, delivery days, location and view your bill instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-7">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
                📍 Delivery Location
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="City e.g. Noida"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="md:col-span-2 border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                />

                <button
                  onClick={checkLocation}
                  className="bg-emerald-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition"
                >
                  Check
                </button>
              </div>

              <input
                type="text"
                placeholder="Full address / sector / landmark"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-4 w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
              />

              {available === true && (
                <p className="mt-4 text-emerald-600 font-semibold">
                  ✅ Delivery available in {location}.
                </p>
              )}

              {available === false && (
                <p className="mt-4 text-red-500 font-semibold">
                  ❌ Delivery is not available in {location} yet.
                </p>
              )}
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-7">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">
                Plan Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <select
                  value={milkType}
                  onChange={(e) => setMilkType(e.target.value)}
                  className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                >
                  <option value="">Select Milk Type</option>
                  <option value="Cow Milk">Cow Milk</option>
                  <option value="Buffalo Milk">Buffalo Milk</option>
                  <option value="Toned Milk">Toned Milk</option>
                </select>

                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                >
                  <option value="500 ml">500 ml</option>
                  <option value="1 Liter">1 Liter</option>
                  <option value="2 Liter">2 Liter</option>
                </select>

                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                />

                <input
                  type="text"
                  value="6 AM - 8 AM"
                  readOnly
                  className="border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                />
              </div>

              <div className="mt-6">
                <p className="font-semibold mb-3 text-gray-900 dark:text-white">
                  Delivery Days
                </p>

                <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`rounded-xl py-3 transition font-semibold ${
                          selectedDays.includes(day)
                            ? "bg-emerald-600 text-white shadow-lg"
                            : "border dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-emerald-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        {day}
                      </button>
                    )
                  )}
                </div>
              </div>

              <textarea
                placeholder="Delivery note e.g. Leave at doorstep"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-6 w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl"
                rows="3"
              />

              <button
                onClick={saveSubscription}
                className="mt-6 w-full bg-gradient-to-r from-emerald-500 to-sky-500 text-white py-4 rounded-2xl font-bold hover:scale-[1.02] transition"
              >
                Save Subscription
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-600 to-sky-500 text-white rounded-3xl shadow-xl p-8 sticky top-24">
            <h2 className="text-2xl font-bold mb-5">Live Preview</h2>

            <div className="space-y-4">
              <p>🥛 Milk Type: {milkType || "Not selected"}</p>
              <p>📦 Quantity: {quantity}</p>
              <p>📅 Start Date: {startDate || "Not selected"}</p>
              <p>
                🗓️ Days:{" "}
                {selectedDays.length ? selectedDays.join(", ") : "Not selected"}
              </p>
              <p>📍 City: {location || "Not checked"}</p>
              <p>🏠 Address: {address || "Not added"}</p>
              <p>🚚 Time Slot: 6 AM - 8 AM</p>

              <div className="bg-white/20 rounded-2xl p-5 mt-5">
                <p className="text-sm opacity-90">Today’s Bill</p>
                <h3 className="text-2xl font-extrabold mt-1">₹{todayBill}</h3>

                <p className="text-sm opacity-90 mt-4">
                  Estimated Monthly Cost
                </p>
                <h3 className="text-4xl font-extrabold mt-1">
                  ₹{monthlyCost}
                </h3>
              </div>

              <p className="text-sm opacity-90">
                💡 Monthly cost = price × quantity × selected days × 4 weeks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscription;