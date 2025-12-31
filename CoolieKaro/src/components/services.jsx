import { Link } from "react-router-dom";
import cartimage from "../assets/cart-image.png";
import coolieimage from "../assets/coolie-image.png";
import wheelchairimage from "../assets/wheel-chair.png";

const services = [
  { id: 1, title: "Coolie", image: coolieimage, link: "/book-coolie" },
  { id: 2, title: "Cart", image: cartimage, link: "/cart-status" },
  {
    id: 3,
    title: "Wheel Chairs",
    image: wheelchairimage,
    link: "/wheel-chairs-services",
  },
];

export default function Services() {
  return (
    <div className="px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 py-10 text-white bg-[rgb(192,100,100)]">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-10 text-left">
        Our Services
      </h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">
        {services.map((service) => (
          <Link
            key={service.id}
            to={service.link}
            className="block hover:scale-105 transition-transform"
          >
            <div className="rounded-lg overflow-hidden shadow-lg bg-white">
              <img
                src={service.image}
                alt={service.title}
                className={`w-full aspect-[4/3] ${
                  service.id === 3 ? "object-contain" : "object-cover"
                }`}
              />
              <div className="p-4 bg-white">
                <h3 className="text-lg sm:text-xl font-semibold text-[rgb(153,46,46)]">
                  {service.title}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
