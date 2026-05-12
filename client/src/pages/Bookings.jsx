import { useEffect, useState } from "react";
import axios from "axios";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings"
      );

      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-center mb-10">
        My Bookings
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-3">
              {booking.airline}
            </h2>

            <p>
              <strong>From:</strong> {booking.from}
            </p>

            <p>
              <strong>To:</strong> {booking.to}
            </p>

            <p>
              <strong>User:</strong>{" "}
              {booking.userEmail}
            </p>

            <h3 className="text-2xl text-blue-600 font-bold mt-4">
              ${booking.price}
            </h3>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Bookings;