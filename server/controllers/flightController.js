import Flight from "../models/Flight.js";

// GET ALL FLIGHTS
export const getFlights = async (
  req,
  res
) => {
  try {
    const flights = await Flight.find();

    res.json(flights);
  } catch (error) {
    res.status(500).json(error);
  }
};

// CREATE FLIGHT
export const createFlight = async (
  req,
  res
) => {
  try {
    const flight = await Flight.create(
      req.body
    );

    res.json(flight);
  } catch (error) {
    res.status(500).json(error);
  }
};

// DELETE FLIGHT
export const deleteFlight = async (
  req,
  res
) => {
  try {
    await Flight.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Flight Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};