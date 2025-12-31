import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-10 px-6 md:px-32">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center md:items-start space-y-6 md:space-y-0">
        {/* Brand Name */}
        <div className="text-2xl font-bold text-[rgb(153,46,46)] w-full md:w-1/3 text-center md:text-left">
          CoolieKaro
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-6 text-[rgb(153,46,46)] text-lg w-full md:w-2/3">
          <div className="flex flex-col space-y-2 text-center md:text-left">
            <span className="font-semibold">Home</span>
            <Link to="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
          </div>

          <div className="flex flex-col space-y-2 text-center md:text-left">
            <span className="font-semibold">Support</span>
            <Link to="/emergency-contact" className="hover:underline">
              Emergency Contact
            </Link>
            <Link to="/about-us" className="hover:underline">
              About Us
            </Link>
          </div>

          <div className="flex flex-col space-y-2 text-center md:text-left">
            <span className="font-semibold">More</span>
            <Link to="/contact-us" className="hover:underline">
              Contact Us
            </Link>
            <Link to="/blog" className="hover:underline">
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
