import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Nav";
import LocationPicker from "./components/home";
import Services from "./components/services";
import Book from "./components/Book";
import Footer from "./components/footer";
import Login from "./pages/login";
import Signup from "./pages/signup";
import OtpConfirmation from "./pages/OtpConfirmation";
import TrainStatus from "./pages/trainstatus";

const App = () => {
  return (
    <div>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <LocationPicker />
              <Services />
              <Book />
            </>
          }
        />
        {/* Login Page */}
        <Route path="/login" element={<Login />} />
        {/* Signup Page */}
        <Route path="/signup" element={<Signup />} />
        {/* OTP Confirmation Page */}
        <Route path="/otp-confirmation" element={<OtpConfirmation />} />
        {/* Train Status Page */}
        <Route path="/status" element={<TrainStatus />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
