import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleGetOtp = () => {
    if (!phone || phone.length < 10) {
      setError("Please enter a valid phone number");
      return;
    }

    // Redirect to OTP Confirmation page with phone number
    navigate("/otp-confirmation", { state: { phone } });
  };

  return (
    <div className="flex flex-col items-center justify-center bg-white px-6 md:px-0">
      {/* Header */}
      <div className="bg-[rgb(153,46,46)] w-full py-4 flex justify-between px-8 md:px-32">
        <h1 className="text-white text-2xl font-bold">CoolieKaro</h1>
        <button className="text-white">🌐 EN</button>
      </div>

      {/* Signup Box */}
      <div className="bg-white w-full max-w-md px-6 py-20 text-center h-screen text-2xl">
        <h2 className="text-[rgb(153,46,46)] text-6xl font-semibold mb-6">
          Log In
        </h2>

        <label className="text-[rgb(153,46,46)] font-medium">
          Enter Your Phone number
        </label>

        <div className="relative mt-2">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
            📞
          </span>
          <input
            type="tel"
            className="w-full border rounded-full py-2 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[rgb(153,46,46)]"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError(""); // Clear error when user types
            }}
          />
        </div>

        {error && <p className="text-red-500 mt-2">{error}</p>}

        <button
          onClick={handleGetOtp}
          className="bg-[rgb(192,100,100)] text-white w-full py-3 rounded-full text-lg font-semibold mt-6 hover:bg-[rgb(153,46,46)] transition cursor-pointer"
        >
          Get OTP
        </button>

        <p className="mt-4 text-[rgb(153,46,46)]">
          Do not have an account?{" "}
          <a href="/signup" className="underline font-medium">
            SignUp here
          </a>
        </p>
      </div>
    </div>
  );
}
