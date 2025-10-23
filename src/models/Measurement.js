import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Measurement = sequelize.define("Measurement", {
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  size: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  bust: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  waist: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  hips: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

export default Measurement;
