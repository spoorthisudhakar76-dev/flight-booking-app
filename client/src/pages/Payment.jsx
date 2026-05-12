import { useLocation } from "react-router-dom";

function Payment() {
  const location = useLocation();

  const flight = location.state;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">

      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-3xl">

        <h1 className="text-5xl font-bold text-center text-blue-600 mb-10">
          Payment Checkout
        </h1>

        {/* FLIGHT DETAILS */}
        <div className="bg-gray-100 p-6 rounded-2xl mb-8">

          <h2 className="text-3xl font-bold mb-4">
            {flight.airline}
          </h2>

          <div className="space-y-3 text-lg">

            <p>
              <strong>From:</strong> {flight.from}
            </p>

            <p>
              <strong>To:</strong> {flight.to}
            </p>

            <p>
              <strong>Departure:</strong>{" "}
              {flight.departureTime}
            </p>

            <p>
              <strong>Price:</strong> $
              {flight.price}
            </p>

          </div>
        </div>

        {/* PAYMENT FORM */}
        <div className="space-y-5">

          <input
            type="text"
            placeholder="Card Holder Name"
            className="border w-full p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Card Number"
            className="border w-full p-4 rounded-xl"
          />

          <div className="grid grid-cols-2 gap-5">

            <input
              type="text"
              placeholder="MM/YY"
              className="border p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="CVV"
              className="border p-4 rounded-xl"
            />

          </div>

          <button
            onClick={() =>
              alert(
                "Payment Successful ✈️"
              )
            }
            className="bg-green-600 hover:bg-green-700 text-white w-full p-5 rounded-xl text-xl font-bold"
          >
            Pay Now
          </button>

        </div>

      </div>
    </div>
  );
}

export default Payment;