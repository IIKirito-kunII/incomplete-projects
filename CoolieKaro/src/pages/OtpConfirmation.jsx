import { useState } from "react";

export default function OtpConfirmation() {
  const [otp, setOtp] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center bg-white px-6 md:px-0">
      {/* Header */}
      <div className="bg-[rgb(153,46,46)] w-full py-4 flex justify-between px-8 md:px-32">
        <h1 className="text-white text-2xl font-bold">CoolieKaro</h1>
        <button className="text-white">🌐 EN</button>
      </div>

      {/* OTP Confirmation Box */}
      <div className="bg-white w-full max-w-md px-6 py-14 text-center">
        <h2 className="text-[rgb(153,46,46)] text-3xl font-semibold mb-6">
          OTP Confirmation
        </h2>

        <p className="text-[rgb(153,46,46)] mb-4">
          You have received an OTP on the mobile number
        </p>

        <input
          type="tel"
          inputMode="numeric"
          pattern="\d*"
          maxLength="6"
          className="w-full border rounded-full py-2 text-center focus:outline-none focus:ring-2 focus:ring-[rgb(153,46,46)]"
          placeholder="Enter OTP here"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <div className="flex items-center justify-center mt-4">
          <input
            type="checkbox"
            id="terms"
            className="mr-2"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />
          <label htmlFor="terms" className="text-[rgb(153,46,46)]">
            I agree to the terms and conditions
          </label>
        </div>

        <button
          className={`w-full py-3 rounded-full text-lg font-semibold mt-6 transition ${
            isChecked
              ? "bg-[rgb(192,100,100)] text-white hover:bg-[rgb(153,46,46)]"
              : "bg-gray-400 text-gray-700 cursor-not-allowed"
          }`}
          disabled={!isChecked}
        >
          Continue
        </button>

        <button className="text-[rgb(153,46,46)] mt-4 underline">
          Resend OTP
        </button>
      </div>
    </div>
  );
}
