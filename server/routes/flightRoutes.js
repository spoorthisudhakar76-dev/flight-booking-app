import express from "express";

import {
  getFlights,
  createFlight,
  deleteFlight,
} from "../controllers/flightController.js";

const router = express.Router();

router.get("/", getFlights);

router.post("/", createFlight);

router.delete(
  "/:id",
  deleteFlight
);

export default router;