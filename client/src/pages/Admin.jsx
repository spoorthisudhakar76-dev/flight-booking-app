import { useEffect, useState } from "react";

import axios from "axios";

function Admin() {
  const [flights, setFlights] = useState([]);

  const [airline, setAirline] =
    useState("");

  const [from, setFrom] = useState("");

  const [to, setTo] = useState("");

  const [price, setPrice] = useState("");

  const [departureTime, setDepartureTime] =
    useState("");

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/flights"
    );

    setFlights(res.data);
  };

  const addFlight = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/flights",
      {
        airline,
        from,
        to,
        price,
        departureTime,
      }
    );

    alert("Flight Added");

    fetchFlights();
  };

  const deleteFlight = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/flights/${id}`
    );

    alert("Flight Deleted");

    fetchFlights();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-center mb-10">
        Admin Dashboard
      </h1>

      {/* FORM */}
      <form
        onSubmit={addFlight}
        className="bg-white p-8 rounded-3xl shadow-xl grid md:grid-cols-5 gap-4 mb-10"
      >

        <input
          type="text"
          placeholder="Airline"
          className="border p-4 rounded-xl"
          onChange={(e) =>
            setAirline(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="From"
          className="border p-4 rounded-xl"
          onChange={(e) =>
            setFrom(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="To"
          className="border p-4 rounded-xl"
          onChange={(e) =>
            setTo(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-4 rounded-xl"
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Departure"
          className="border p-4 rounded-xl"
          onChange={(e) =>
            setDepartureTime(e.target.value)
          }
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-bold md:col-span-5">
          Add Flight
        </button>

      </form>

      {/* FLIGHTS */}
      <div className="grid md:grid-cols-3 gap-8">

        {flights.map((flight) => (
          <div
            key={flight._id}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-2xl font-bold mb-3">
              {flight.airline}
            </h2>

            <p>
              <strong>From:</strong>
              {flight.from}
            </p>

            <p>
              <strong>To:</strong>
              {flight.to}
            </p>

            <p>
              <strong>Price:</strong>
              ${flight.price}
            </p>

            <div className="flex gap-3 mt-5">

              <button
                onClick={() =>
                  deleteFlight(flight._id)
                }
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Admin;