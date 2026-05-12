import { Link } from "react-router-dom";

import {
  FaPlaneDeparture,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Navbar({
  darkMode,
  setDarkMode,
}) {
  return (
    <nav
      className={`shadow-lg px-10 py-5 flex justify-between items-center sticky top-0 z-50 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >

      <div className="flex items-center gap-3">

        <FaPlaneDeparture className="text-3xl text-blue-600" />

        <h1 className="text-3xl font-bold text-blue-600">
          SkyBooker
        </h1>

      </div>

      <div className="flex gap-8 text-lg font-semibold items-center">

        <Link to="/">Home</Link>

        <Link to="/flights">
          Flights
        </Link>

        <Link to="/bookings">
          Bookings
        </Link>

        <Link to="/admin">
          Admin
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? (
            <FaSun className="text-2xl text-yellow-400" />
          ) : (
            <FaMoon className="text-2xl text-gray-700" />
          )}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;