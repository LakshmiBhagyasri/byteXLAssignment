import { useState } from "react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";

function App() {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-100 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">🌐 InfoHub</h1>

      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab("weather")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "weather" ? "bg-blue-600 text-white" : "bg-white border"
          }`}
        >
          Weather
        </button>
        <button
          onClick={() => setActiveTab("currency")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "currency" ? "bg-blue-600 text-white" : "bg-white border"
          }`}
        >
          Currency
        </button>
        <button
          onClick={() => setActiveTab("quote")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "quote" ? "bg-blue-600 text-white" : "bg-white border"
          }`}
        >
          Quote
        </button>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        {activeTab === "weather" && <WeatherModule />}
        {activeTab === "currency" && <CurrencyConverter />}
        {activeTab === "quote" && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;
