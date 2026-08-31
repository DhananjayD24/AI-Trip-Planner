import { generateTripWithLLM } from "../services/llmService.js";
import tripdata from "../data/tripData.js";

export const generateTrip = async (req, res) => {
  try {
    const {
      from,
      destination,
      days,
    } = req.body;

    if (!from || !destination || !days) {
      return res.status(400).json({
        message: "from, destination and days are required",
      });
    }
    // return res.status(200).json(tripdata);
    const trip = await generateTripWithLLM({
      from,
      destination,
      days: Number(days),
    });

    return res.status(200).json(trip);

  } catch (error) {
    console.error("Generate trip error:", error);
    return res.status(200).json(tripdata);
    return res.status(500).json({
      message: "Failed to generate trip",
    });
  }
};