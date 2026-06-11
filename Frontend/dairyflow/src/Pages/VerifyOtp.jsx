import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/api";

function VerifyOtp() {
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/verify-otp", {
        email,
        otp,
      });

      toast.success(res.data.message);

      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "OTP verification failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-950 to-emerald-950 px-6">
      <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-4xl font-bold text-white mb-6 text-center">
          Verify OTP
        </h2>

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 transition py-4 rounded-xl text-white font-semibold"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}

export default VerifyOtp;