import express from "express";
import {
  addMeasurement,
  getMeasurements,
  getMeasurementById,
  deleteMeasurement,
} from "../controllers/measurementController.js";

const router = express.Router();

router.post("/", addMeasurement);
router.get("/", getMeasurements);
router.get("/:id", getMeasurementById);
router.delete("/:id", deleteMeasurement);

export default router;
