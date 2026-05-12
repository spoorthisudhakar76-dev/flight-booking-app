import mongoose from "mongoose";
import dotenv from "dotenv";

import Flight from "./models/Flight.js";

dotenv.config();

const flights = [
  {
    airline: "Emirates",
    from: "Dubai",
    to: "London",
    price: 450,
    departureTime: "10:30 AM",
  },
  {
    airline: "Qatar Airways",
    from: "Doha",
    to: "Paris",
    price: 520,
    departureTime: "2:00 PM",
  },
  {
    airline: "Singapore Airlines",
    from: "Singapore",
    to: "Tokyo",
    price: 620,
    departureTime: "8:15 AM",
  },
  {
    airline: "Air India",
    from: "Delhi",
    to: "Mumbai",
    price: 120,
    departureTime: "6:45 AM",
  },
  {
    airline: "Lufthansa",
    from: "Berlin",
    to: "New York",
    price: 740,
    departureTime: "9:20 PM",
  },
  {
    airline: "British Airways",
    from: "London",
    to: "Toronto",
    price: 680,
    departureTime: "11:00 AM",
  },
  {
    airline: "Turkish Airlines",
    from: "Istanbul",
    to: "Rome",
    price: 300,
    departureTime: "4:00 PM",
  },
  {
    airline: "Etihad Airways",
    from: "Abu Dhabi",
    to: "Sydney",
    price: 920,
    departureTime: "1:30 AM",
  },
  {
    airline: "Delta Airlines",
    from: "Los Angeles",
    to: "Chicago",
    price: 250,
    departureTime: "3:45 PM",
  },
  {
    airline: "Air France",
    from: "Paris",
    to: "Dubai",
    price: 580,
    departureTime: "7:10 PM",
  },
];

const seedFlights = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Flight.deleteMany();

    await Flight.insertMany(flights);

    console.log("Flights Added Successfully");

    process.exit();
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};

seedFlights();