import express from "express";
import cors from "cors";

import tripRoutes from "./routes/tripRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/trips", tripRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Trip Planner API is running",
  });
});

export default app;