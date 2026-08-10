// PredictionsList.jsx
import { useState } from "react";

const PredictionsList = () => {
  const [predictions] = useState([
    {
      id: 1,
      question: "Will it rain in Lagos tomorrow?",
      options: ["Yes", "No"],
      endDate: "2025-12-29T18:00",
    },
    {
      id: 2,
      question: "Will Bitcoin reach $120k in 2026?",
      options: ["Yes", "No"],
      endDate: "2026-01-01T00:00",
    },
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Active Predictions</h2>

      {predictions.map((pred) => (
        <div
          key={pred.id}
          style={{
            background: "#f9f9f9",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          <h3>{pred.question}</h3>
          <p>Options: {pred.options.join(" or ")}</p>
          <p>Ends: {new Date(pred.endDate).toLocaleString()}</p>
          <button style={{ marginRight: "10px", padding: "8px 16px" }}>
            View & Bet
          </button>
          <button style={{ padding: "8px 16px" }}>Share Link</button>
        </div>
      ))}
    </div>
  );
};

export default PredictionsList;