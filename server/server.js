import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

/**
 * Weather API - /api/weather?city=Hyderabad
 */
app.get("/api/weather", async (req, res) => {
  try {
    const city = (req.query.city || "Hyderabad").trim();
    if (!city) return res.status(400).json({ error: "city required" });

    const apiKey = process.env.OPENWEATHER_KEY;
    if (!apiKey) return res.status(500).json({ error: "OPENWEATHER_KEY not set" });

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: { q: city, units: "metric", appid: apiKey },
      }
    );

    const data = response.data;
    res.json({
      location: data.name,
      temperature: Math.round(data.main.temp * 10) / 10,
      condition: data.weather?.[0]?.description || "N/A",
    });
  } catch (err) {
    const status = err.response?.status || 500;
    const msg = err.response?.data?.message || err.message;
    res.status(status).json({ error: "Could not fetch weather", details: msg });
  }
});

/**
 * Currency API - /api/currency?amount=100
 */
app.get("/api/currency", async (req, res) => {
  try {
    const amount = parseFloat(req.query.amount ?? "1");
    if (isNaN(amount) || amount <= 0)
      return res.status(400).json({ error: "amount must be positive" });

    const response = await axios.get("https://api.exchangerate.host/latest", {
      params: { base: "INR" },
    });

    const rates = response.data.rates || {};
    const usd = rates.USD ?? null;
    const eur = rates.EUR ?? null;
    if (!usd || !eur)
      return res.status(502).json({ error: "Rate data unavailable" });

    res.json({
      input: amount,
      usd: (amount * usd).toFixed(2),
      eur: (amount * eur).toFixed(2),
      rates: { USD: usd, EUR: eur },
      date: response.data.date,
    });
  } catch (err) {
    res.status(500).json({
      error: "Could not fetch currency data",
      details: err.message,
    });
  }
});

/**
 * Quote API - /api/quote
 */
app.get("/api/quote", async (req, res) => {
  try {
    const response = await axios.get("https://api.quotable.io/random");
    res.json({
      text: response.data.content,
      author: response.data.author,
    });
  } catch (err) {
    res.status(500).json({
      error: "Could not fetch quote",
      details: err.message,
    });
  }
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
