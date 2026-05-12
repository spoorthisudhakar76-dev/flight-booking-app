import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO */}
      <div
        className="h-[90vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
        }}
      >
        <div className="bg-black/60 w-full h-full flex flex-col justify-center items-center text-center px-5">
          
          <h1 className="text-6xl font-bold text-white mb-6">
            Book Flights Easily
          </h1>

          <p className="text-white text-xl mb-8 max-w-2xl">
            Discover amazing destinations and book flights
            at the best prices with SkyBooker.
          </p>

          <Link
            to="/flights"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-xl"
          >
            Explore Flights
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="p-16 grid md:grid-cols-3 gap-8">

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Best Prices
          </h2>

          <p className="text-gray-600">
            Compare and book flights at affordable prices.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Fast Booking
          </h2>

          <p className="text-gray-600">
            Book your tickets instantly with easy steps.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Global Destinations
          </h2>

          <p className="text-gray-600">
            Travel anywhere around the world easily.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;