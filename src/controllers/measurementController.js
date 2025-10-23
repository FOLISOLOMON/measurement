import Measurement from "../models/Measurement.js";

// Add new measurement
export const addMeasurement = async (req, res) => {
  try {
    const data = await Measurement.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: "Error saving measurement", error });
  }
};

// Get all measurements
export const getMeasurements = async (req, res) => {
  try {
    const data = await Measurement.findAll({ order: [["createdAt", "DESC"]] });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching measurements", error });
  }
};

// Get single measurement
export const getMeasurementById = async (req, res) => {
  try {
    const record = await Measurement.findByPk(req.params.id);
    record ? res.json(record) : res.status(404).json({ message: "Not found" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching record", error });
  }
};

// Delete measurement
export const deleteMeasurement = async (req, res) => {
  try {
    const record = await Measurement.findByPk(req.params.id);
    if (!record) return res.status(404).json({ message: "Not found" });
    await record.destroy();
    res.json({ message: "Measurement deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting record", error });
  }
};
