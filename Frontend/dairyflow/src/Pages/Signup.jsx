import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/api";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/signup", formData);

      toast.success(res.data.message);

      navigate("/verify-otp", {
        state: { email: formData.email },
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8">
      <form
        onSubmit={handleSignup}
        className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mb-6">
          Join DairyFlow and manage your milk subscription.
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl mb-4"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border dark:border-gray-700 dark:bg-gray-800 dark:text-white p-3 rounded-xl mb-5"
        />

        <button className="w-full bg-emerald-600 text-white py-3 rounded-2xl font-semibold hover:bg-emerald-700">
          Sign Up
        </button>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;