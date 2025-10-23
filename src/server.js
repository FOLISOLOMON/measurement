import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// ✅ Load environment variables before anything else
dotenv.config();

import sequelize from "./config/db.js";
import measurementRoutes from "./routes/measurementRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/measurements", measurementRoutes);

const PORT = process.env.PORT || 5000;

// ✅ Test the database connection first
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Database connection established successfully.");
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Unable to connect to the database:", err.message);
  });
