import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

console.log(
    "Gemini key loaded:",
    Boolean(process.env.GEMINI_API_KEY),
  );
  
  console.log(
    "Gemini key length:",
    process.env.GEMINI_API_KEY?.length,
  );

const normalizeTripDescription = (description) => {
  if (typeof description !== "string") {
    return "";
  }

  const trimmed = description.trim();

  if (!trimmed) {
    return "";
  }

  return trimmed
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(" | ");
};

const tripSchema = {
  oneOf: [
    {
      type: "object",
      properties: {
        from: { type: "string" },
        destination: { type: "string" },
        days: { type: "integer" },
        suggestedPlaces: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              title: { type: "string" },
              category: {
                type: "string",
                enum: ["must-visit", "beautiful", "should-visit"],
              },
              duration: { type: "integer" },
              cost: { type: "number" },
            },
            required: ["id", "title", "category", "duration", "cost"],
            additionalProperties: false,
          },
        },
        itinerary: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              dayNumber: { type: "integer" },
              date: { type: "string" },
              items: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    type: { type: "string", enum: ["meal", "location", "stay"] },
                    mealType: {
                      type: ["string", "null"],
                      enum: ["breakfast", "lunch", "dinner", null],
                    },
                    title: { type: "string" },
                    category: {
                      type: ["string", "null"],
                      enum: ["must-visit", "beautiful", "should-visit", null],
                    },
                    duration: { type: ["integer", "null"] },
                    cost: { type: ["number", "null"] },
                    location: { type: ["string", "null"] },
                    options: { type: "array", items: { type: "string" } },
                    checkIn: { type: ["string", "null"] },
                    checkOut: { type: ["string", "null"] },
                  },
                  required: [
                    "id",
                    "type",
                    "mealType",
                    "title",
                    "category",
                    "duration",
                    "cost",
                    "location",
                    "options",
                    "checkIn",
                    "checkOut",
                  ],
                  additionalProperties: false,
                },
              },
            },
            required: ["id", "dayNumber", "date", "items"],
            additionalProperties: false,
          },
        },
      },
      required: ["from", "destination", "days", "suggestedPlaces", "itinerary"],
      additionalProperties: false,
    },
    {
      type: "object",
      properties: {
        error: { type: "string" },
      },
      required: ["error"],
      additionalProperties: false,
    },
  ],
};

export const generateTripWithLLM = async ({
  from,
  destination,
  days,
  description,
}) => {
    const compactDescription = normalizeTripDescription(description);
    const descriptionContext = compactDescription
      ? `
    TRIP DESCRIPTION (soft preference only):
    "${compactDescription}"
    - If possible, make the itinerary align with this description.
    - If the description conflicts with realistic travel planning, prioritize practical logistics and a realistic itinerary.
    - Keep the description brief and use it as a preference, not a hard requirement.
      `
      : "";

    const prompt = `
    You are an expert travel itinerary planner.
     
    Generate a realistic ${days}-day trip from ${from} to ${destination}.
    ${descriptionContext}
     
    OUTPUT:
    - Return ONLY JSON matching the provided schema.
    - Do not add, remove, or omit fields.
    - All IDs must be unique.
    - Duration = minutes.
    - Costs = approximate INR.
    - Create exactly ${days} itinerary days.
    - If the trip request is invalid, unrealistic, empty, or not a real travel scenario, return:
      { "error": "We couldn't generate a trip for these details. Please enter real locations and a valid number of days." }
    - Do not invent a trip for impossible inputs.
      
    SUGGESTED PLACES:
    - Generate useful sightseeing places around the destination.
    - Categorize each place as exactly: must-visit, beautiful, or should-visit.
    - Do not repeat any itinerary sightseeing location in suggestedPlaces.
    - Do not duplicate a sightseeing place across itinerary days.
    
    ITINERARY:
    - Plan practical sightseeing for every day.
    - Group geographically nearby places together.
    - Avoid unrealistic travel between distant places on the same day.
    - Make the itinerary practical for a normal tourist.
    - Place overnight stays in geographically sensible locations.
    - Change hotel areas only when geographically useful; do not move hotels unnecessarily.
    - If the trip description suggests certain interests or vibes, reflect them in the itinerary when practical.
    
    MEALS:
    - Include breakfast and dinner when appropriate.
    - Always include lunch.
    - For every meal, provide at most 5 nearby restaurant options.
    - Restaurant options must be real restaurant names appropriate to that day's location.
    
    HOTELS:
    - Include a night stay for every overnight stay.
    - Provide the hotel's short area/location, e.g. "Panjim", "Calangute / Baga", "Anjuna / Vagator".
    - Provide at most 5 nearby hotel options.
    - Include check-in and check-out day.
    - Keep hotel locations geographically sensible and avoid unnecessary changes.
    
    Return ONLY the structured JSON.
    `;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",

    contents: prompt,

    config: {
      responseMimeType: "application/json",
      responseJsonSchema: tripSchema,
    },
  });

  return JSON.parse(response.text);
};