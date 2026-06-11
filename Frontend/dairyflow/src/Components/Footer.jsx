import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t dark:border-gray-800 mt-16">
      <div className="max-w-6xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-extrabold text-emerald-600">
            🥛 DairyFlow
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mt-4 text-sm leading-relaxed">
            Smart milk subscription platform to manage deliveries,
            track usage, and simplify daily life.
          </p>

          {/* 🔥 Social Media */}
          <div className="flex gap-4 mt-5 text-xl">

            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://instagram.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-pink-500 hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://twitter.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-300 hover:text-sky-500 hover:scale-110 transition"
            >
              <FaTwitter />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
            <li><Link to="/" className="hover:text-emerald-600">Home</Link></li>
            <li><Link to="/plans" className="hover:text-emerald-600">Plans</Link></li>
            <li><Link to="/subscription" className="hover:text-emerald-600">Subscribe</Link></li>
            <li><Link to="/dashboard" className="hover:text-emerald-600">Dashboard</Link></li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Features
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
            <li>Real-time Tracking</li>
            <li>Flexible Plans</li>
            <li>Pause/Resume Delivery</li>
            <li>Analytics Dashboard</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Contact
          </h3>

          <p className="text-gray-600 dark:text-gray-300 text-sm">
            📧 support@dairyflow.com
          </p>

          <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
            📞 +91 78973 89771
          </p>

          <button className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-emerald-700 transition">
            Get Support
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t dark:border-gray-800 text-center text-gray-500 text-sm py-5">
        © 2026 DairyFlow. Built with ❤️ by Supriya
      </div>
    </footer>
  );
}

export default Footer;