import { useState } from "react";
import FeatureCard from "../Components/FeatureCard";
import { Link } from "react-router-dom";

function Home() {
  const [openIndex, setOpenIndex] = useState(null);

  const stats = [
    ["500+", "Happy Customers"],
    ["2K+", "Monthly Deliveries"],
    ["98%", "On-Time Delivery"],
  ];

  const steps = [
    ["1", "Choose Plan", "Select cow, buffalo, or toned milk."],
    ["2", "Set Schedule", "Pick quantity and delivery days."],
    ["3", "Track Usage", "View consumption and spending insights."],
    ["4", "Pause Anytime", "Skip or pause delivery when needed."],
  ];

  const faqs = [
    ["Can I pause delivery?", "Yes, you can pause or skip deliveries anytime."],
    ["Can I change quantity?", "Yes, you can update quantity from subscription settings."],
    ["Is there an admin dashboard?", "Yes, admin can manage users, orders, revenue, and deliveries."],
    ["Can I check delivery location?", "Yes, users can check if delivery is available in their city."],
  ];

  const testimonials = [
    {
      name: "Aarav Sharma",
      text: "DairyFlow made managing daily milk delivery very simple. The pause feature is really useful.",
    },
    {
      name: "Priya Verma",
      text: "The dashboard helps me track monthly spending and milk usage clearly.",
    },
    {
      name: "Rohit Singh",
      text: "Fresh delivery, clean interface, and easy subscription management. Great experience.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-emerald-600 font-semibold mb-3">
            🥛 Smart Milk Delivery App
          </p>

          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Manage Your Milk
            <span className="text-emerald-600"> Subscription Smartly</span>
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mt-5 text-lg">
            Choose plans, manage deliveries, track usage, and view insights from
            one modern dashboard.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/plans">
              <button className="bg-gradient-to-r from-emerald-500 to-sky-500 text-white px-7 py-3 rounded-full font-semibold hover:scale-105 transition">
                Explore Plans
              </button>
            </Link>

            <Link to="/dashboard">
              <button className="border border-emerald-600 text-emerald-600 px-7 py-3 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition">
                View Dashboard
              </button>
            </Link>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://i.pinimg.com/736x/ff/bf/cf/ffbfcf2f59b6272a03d528a0dc226a3d.jpg"
            alt="Fresh milk"
            className="rounded-3xl shadow-2xl w-full h-[430px] object-cover"
          />

          <div className="absolute bottom-5 left-5 bg-white dark:bg-gray-900 text-gray-800 dark:text-white px-5 py-3 rounded-2xl shadow-lg">
            🚚 Morning delivery active
          </div>

          <div className="absolute top-5 right-5 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-lg">
            100% Fresh
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-md p-6 text-center hover:-translate-y-1 transition"
            >
              <h3 className="text-4xl font-extrabold text-emerald-600">
                {stat[0]}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {stat[1]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
          Powerful App Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <FeatureCard
            icon="📅"
            title="Subscription"
            description="Create flexible milk schedules."
          />
          <FeatureCard
            icon="🚚"
            title="Delivery Tracking"
            description="Track daily doorstep delivery."
          />
          <FeatureCard
            icon="📊"
            title="Analytics"
            description="View usage and spending reports."
          />
          <FeatureCard
            icon="🧑‍💼"
            title="Admin Panel"
            description="Manage users, orders and revenue."
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
          How DairyFlow Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step[0]}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-md p-6 hover:-translate-y-1 transition"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold mb-4">
                {step[0]}
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {step[1]}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">
                {step[2]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Before vs After */}
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
          Before vs After DairyFlow
        </h2>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-md overflow-hidden">
          <div className="grid grid-cols-3 bg-emerald-600 text-white font-semibold">
            <div className="p-4">Task</div>
            <div className="p-4">Without App</div>
            <div className="p-4">With DairyFlow</div>
          </div>

          {[
            ["Order Management", "Manual calls", "Digital subscriptions"],
            ["Delivery Tracking", "No visibility", "Track delivery status"],
            ["Business Insights", "Guesswork", "Analytics dashboard"],
          ].map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-3 border-b dark:border-gray-700 text-gray-700 dark:text-gray-200"
            >
              <div className="p-4 font-medium">{row[0]}</div>
              <div className="p-4">{row[1]}</div>
              <div className="p-4">{row[2]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-md p-6 hover:-translate-y-1 transition"
            >
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                “{item.text}”
              </p>

              <div className="mt-4 text-yellow-400">⭐⭐⭐⭐⭐</div>

              <p className="mt-2 text-emerald-600 font-semibold">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badge */}
      <section className="px-8 pb-20">
        <div className="bg-gradient-to-r from-emerald-600 to-sky-500 text-white rounded-3xl p-8 text-center shadow-xl">
          <h2 className="text-2xl font-bold">
            Trusted by 500+ Dairy Customers 🚀
          </h2>
          <p className="mt-2 text-sm opacity-90">
            Fast delivery • Smart tracking • Reliable subscription management
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
          FAQs
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full text-left p-5 flex justify-between items-center"
              >
                <span className="font-bold text-gray-900 dark:text-white">
                  {faq[0]}
                </span>

                <span className="text-xl text-emerald-600">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600 dark:text-gray-300 text-sm">
                  {faq[1]}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;