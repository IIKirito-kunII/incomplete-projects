import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-control-geocoder/dist/Control.Geocoder.css";
import L from "leaflet";
import "leaflet-control-geocoder";
import { OpenStreetMapProvider } from "leaflet-geosearch";
import { FaMapMarkerAlt } from "react-icons/fa";

const locationIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2776/2776067.png",
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -24],
});

export default function LocationPicker() {
  const [position, setPosition] = useState([28.6139, 77.209]);
  const [suggestions, setSuggestions] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);
  const mapRef = useRef(null);
  const provider = new OpenStreetMapProvider();

  useEffect(() => {
    if (!mapRef.current) return;
  }, []);

  const handleInputChange = (e) => {
    const query = e.target.value;
    setInputValue(query);
    if (!query) {
      setSuggestions([]);
      return;
    }

    provider
      .search({ query })
      .then((results) => setSuggestions(results))
      .catch((error) => console.error("Error fetching suggestions:", error));
  };

  const handleSelectLocation = (lat, lon, name) => {
    setPosition([lat, lon]);
    setInputValue(name);
    setSuggestions([]);
  };

  function ChangeView({ center }) {
    const map = useMap();
    map.setView(center, 11, { animate: true });
    return null;
  }

  return (
    <div className="flex flex-col md:flex-row px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 my-10 gap-6 md:gap-10 items-center custom-responsive">
      {/* Left: Location Input */}
      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-4 relative">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold pb-6 text-[rgb(153,46,46)]">
          Book Coolies <br /> on the Go
        </h1>
        <h2 className="text-lg sm:text-xl font-semibold text-[rgb(153,46,46)]">
          Enter Pickup Location
        </h2>
        <div className="relative w-full">
          <FaMapMarkerAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[rgb(153,46,46)] text-xl" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Search location..."
            className="max-w-[450px] w-full md:w-[350px] lg:w-[450px] pl-10 p-3 border border-gray-500 rounded-full text-lg"
          />
        </div>
        {suggestions.length > 0 && (
          <ul className="absolute top-full left-0 w-full max-w-[450px] bg-white border border-gray-300 rounded-lg z-10 shadow-lg max-h-48 overflow-auto">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="p-3 cursor-pointer hover:bg-gray-200"
                onClick={() =>
                  handleSelectLocation(
                    suggestion.y,
                    suggestion.x,
                    suggestion.label
                  )
                }
              >
                {suggestion.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Right: Map Display */}
      <div className="w-full max-w-[450px] h-64 sm:h-[350px] md:h-[400px] lg:h-[450px] rounded-lg overflow-hidden z-0">
        <Suspense fallback={<div>Loading Map...</div>}>
          <MapContainer
            center={position}
            zoom={11}
            className="w-full h-full"
            whenCreated={(map) => (mapRef.current = map)}
          >
            <ChangeView center={position} />
            <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
            <Marker position={position} icon={locationIcon} />
          </MapContainer>
        </Suspense>
      </div>
    </div>
  );
}
