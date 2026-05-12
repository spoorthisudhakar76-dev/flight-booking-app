import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  FaPlane,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Flights() {
  const navigate = useNavigate();

  const [flights, setFlights] = useState([]);

  const [filteredFlights, setFilteredFlights] =
    useState([]);

  const [from, setFrom] = useState("");

  const [to, setTo] = useState("");

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/flights"
      );

      setFlights(res.data);

      setFilteredFlights(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const searchFlights = () => {
    const filtered = flights.filter(
      (flight) =>
        flight.from
          .toLowerCase()
          .includes(from.toLowerCase()) &&
        flight.to
          .toLowerCase()
          .includes(to.toLowerCase())
    );

    setFilteredFlights(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white p-16 text-center">

        <h1 className="text-6xl font-bold mb-4">
          Find Your Dream Flight ✈️
        </h1>

        <p className="text-xl text-gray-200">
          Book affordable flights worldwide
        </p>

        {/* SEARCH */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mt-10 max-w-5xl mx-auto grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="From"
            value={from}
            onChange={(e) =>
              setFrom(e.target.value)
            }
            className="border p-4 rounded-xl text-black"
          />

          <input
            type="text"
            placeholder="To"
            value={to}
            onChange={(e) =>
              setTo(e.target.value)
            }
            className="border p-4 rounded-xl text-black"
          />

          <button
            onClick={searchFlights}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-lg font-bold"
          >
            Search Flights
          </button>

        </div>
      </div>

      {/* FLIGHTS */}
      <div className="p-10 grid md:grid-cols-3 gap-10">

        {filteredFlights.map((flight) => (
          <div
            key={flight._id}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
          >

            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
              alt="flight"
              className="h-56 w-full object-cover"
            />

            <div className="p-6">

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-3xl font-bold">
                  {flight.airline}
                </h2>

                <FaPlane className="text-blue-600 text-2xl" />

              </div>

              <div className="space-y-3 text-gray-700">

                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-red-500" />

                  <strong>From:</strong>
                  {flight.from}
                </p>

                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-green-500" />

                  <strong>To:</strong>
                  {flight.to}
                </p>

                <p>
                  <strong>Departure:</strong>{" "}
                  {flight.departureTime}
                </p>

              </div>

              <div className="flex justify-between items-center mt-6">

                <h3 className="text-4xl font-bold text-blue-600">
                  ${flight.price}
                </h3>

                <button
                  onClick={() =>
                    navigate("/payment", {
                      state: flight,
                    })
                  }
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Book Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Flights;