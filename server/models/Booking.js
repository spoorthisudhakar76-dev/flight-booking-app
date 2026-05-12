import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userEmail: String,
    flightId: String,
    airline: String,
    from: String,
    to: String,
    price: Number,
  },
  { timestamps: true }
);

export default mongoose.model(
  "Booking",
  bookingSchema
);