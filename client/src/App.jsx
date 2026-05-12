import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useState } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Booking from "./pages/Booking";
import Bookings from "./pages/Bookings";
import Admin from "./pages/Admin";
import Payment from "./pages/Payment";

function App() {
  const [darkMode, setDarkMode] =
    useState(false);

  return (
    <div
      className={
        darkMode
          ? "bg-black text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }
    >

      <BrowserRouter>

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/flights"
            element={<Flights />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/booking"
            element={<Booking />}
          />

          <Route
            path="/bookings"
            element={<Bookings />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />

          <Route
            path="/payment"
            element={<Payment />}
          />

        </Routes>

      </BrowserRouter>

    </div>
  );
}

export default App;