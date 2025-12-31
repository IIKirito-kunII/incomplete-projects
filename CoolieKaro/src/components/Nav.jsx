import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[rgb(153,46,46)] text-white px-8 md:px-16 lg:px-32 py-4 shadow-lg font-[Inter, sans-serif] relative">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold">CoolieKaro</Link>

        {/* Desktop Navigation */}
        <div className="hidden min-[1151px]:flex space-x-6 text-2xl font-medium ml-auto">
          <Link to="/" className="hover:text-gray-300 flex items-center space-x-1">
            <Globe size={18} className="text-white" />
            <span>EN</span>
          </Link>
          <Link to="/status" className="hover:text-gray-300">Train Status</Link>
          <Link to="/help" className="hover:text-gray-300">Help</Link>
          <Link to="/login" className="hover:text-gray-300">Login</Link>
        </div>

        <div className="hidden min-[1151px]:flex">
          <Link to="/signup"
            className="bg-white text-[rgb(153,46,46)] mx-10 px-6 py-2 rounded-full hover:bg-gray-200 text-2xl font-semibold">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`fixed top-4 right-4 z-50 text-white min-[1151px]:hidden transition-opacity duration-300 
            ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          onClick={() => setIsOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Navigation Background (Blur Effect Stays Static) */}
      <div
        className={`fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)] backdrop-blur-md transition-opacity duration-300 
        ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} min-[1151px]:hidden`}
        onClick={() => setIsOpen(false)} // Close when clicking outside
      >
        {/* Sidebar (Now Smoothly Slides In) */}
        <div
          className={`fixed right-0 top-0 w-[250px] h-full bg-[rgba(153,46,46,0.9)] text-white flex flex-col 
            items-center pt-10 space-y-6 text-xl font-medium shadow-xl transition-transform duration-300 ease-in-out 
            ${isOpen ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        >
          <button className="absolute top-4 right-4 text-white" onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
          <Link to="/" className="hover:text-gray-300 flex items-center space-x-1">
            <Globe size={18} className="text-white" />
            <span>EN</span>
          </Link>
          <Link to="/status" className="hover:text-gray-300">Train Status</Link>
          <Link to="/help" className="hover:text-gray-300">Help</Link>
          <Link to="/login" className="hover:text-gray-300">Login</Link>
          <Link
            to="/signup"
            className="bg-white text-[rgb(153,46,46)] px-6 py-2 rounded-full hover:bg-gray-200 text-base font-semibold">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
