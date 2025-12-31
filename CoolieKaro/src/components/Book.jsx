import { Link } from "react-router-dom";

export default function BookCoolie() {
  return (
    <div className="flex flex-col items-center text-center md:text-left md:items-start py-16 px-6 md:py-20 md:px-32 bg-white">
      <h2 className="text-[rgb(153,46,46)] text-4xl md:text-6xl font-bold mb-6 md:py-10 leading-snug md:leading-tight">
        Book a Coolie at <br className="hidden md:block" /> affordable fare
      </h2>
      <Link
        to="/signup"
        className="bg-[rgb(192,100,100)] text-white w-fit px-6 py-3 text-xl md:text-2xl font-semibold rounded-full flex items-center gap-2 hover:bg-[rgb(153,46,46)] transition-transform hover:scale-105"
      >
        Book Now <span className="text-xl md:text-2xl">➜</span>
      </Link>
    </div>
  );
}
