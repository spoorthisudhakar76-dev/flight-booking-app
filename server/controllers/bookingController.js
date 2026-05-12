import Booking from "../models/Booking.js";

export const createBooking = async (
  req,
  res
) => {
  try {
    const booking = await Booking.create(
      req.body
    );

    res.json(booking);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const getBookings = async (
  req,
  res
) => {
  try {
    const bookings = await Booking.find();

    res.json(bookings);
  } catch (error) {
    res.status(500).json(error);
  }
};