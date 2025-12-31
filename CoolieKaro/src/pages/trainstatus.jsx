import { useState } from "react";
import Navbar from "../components/Nav";

export default function TrainStatus() {
  const [trainNumber, setTrainNumber] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "YOUR_API_KEY"; // Replace with actual API key

  const fetchTrainStatus = async () => {
    if (!trainNumber) {
      alert("Please enter a train number.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `https://indianrailapi.com/api/v2/livetrainstatus/apikey/${API_KEY}/trainnumber/${trainNumber}/date/${getTodayDate()}/`
      );
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error("Error fetching train status:", error);
      alert("Failed to fetch train status. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
  };

  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen px-4">
        <h2 className="text-[rgb(153,46,46)] text-3xl font-semibold mb-6">
          Check Train Status
        </h2>

        {/* Check by Train */}
        <div className="bg-[rgb(240,200,200)] p-6 rounded-lg w-full max-w-md text-center shadow-md">
          <h3 className="text-[rgb(153,46,46)] font-semibold mb-2">
            Check by Train
          </h3>
          <input
            type="text"
            className="w-full border rounded-full py-2 px-4 mt-2 focus:outline-none"
            placeholder="Enter Train Name/No."
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
          />
          <button
            onClick={fetchTrainStatus}
            className="bg-[rgb(153,46,46)] text-white w-full py-2 rounded-full mt-4 hover:bg-[rgb(120,30,30)] transition cursor-pointer"
            disabled={loading}
          >
            {loading ? "Checking..." : "Check Status"}
          </button>
        </div>

        <p className="my-4 text-[rgb(153,46,46)]">or</p>

        {/* Check by Station */}
        <div className="bg-[rgb(240,200,200)] p-6 rounded-lg w-full max-w-md text-center shadow-md">
          <h3 className="text-[rgb(153,46,46)] font-semibold mb-2">
            Check by Station
          </h3>
          <input
            type="text"
            className="w-full border rounded-full py-2 px-4 mt-2 focus:outline-none"
            placeholder="Enter source station"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <input
            type="text"
            className="w-full border rounded-full py-2 px-4 mt-2 focus:outline-none"
            placeholder="Enter destination station"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
          <button className="bg-[rgb(153,46,46)] text-white w-full py-2 rounded-full mt-4 hover:bg-[rgb(120,30,30)] transition cursor-pointer">
            Check Status
          </button>
        </div>

        {/* Train Status Result */}
        {status && (
          <div className="bg-white p-4 rounded-lg shadow-md mt-6 w-full max-w-md text-gray-800">
            <h3 className="text-lg font-semibold">Train Status:</h3>
            <p>
              <strong>Train:</strong> {status.TrainName} ({status.TrainNumber})
            </p>
            <p>
              <strong>Current Station:</strong> {status.CurrentStation?.Name}
            </p>
            <p>
              <strong>Status:</strong> {status.CurrentStation?.Status}
            </p>
            <p>
              <strong>Last Updated:</strong> {status.LastUpdated}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
