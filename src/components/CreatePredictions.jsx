// CreatePrediction.jsx
import { useState } from "react";

const CreatePrediction = () => {
  const [question, setQuestion] = useState("");
  const [description, setDescription] = useState("");
  const [endDate, setEndDate] = useState("");
  //Yes/ No options for the prediction
  const [option1, setOption1] = useState("Yes");
  const [option2, setOption2] = useState("No");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPrediction = {
      question,
      description,
      options: [option1, option2],
      endDate,
      createdAt: new Date().toLocaleString(),
      shareLink: "https://myprediction.app/share/abc123",
    };

    console.log("Prediction created:", newPrediction);
    alert("Prediction created successfully! Check the console.");
    
    // Clear the form after submit
    setQuestion("");
    setDescription("");
    setEndDate("");
    setOption1("Yes");
    setOption2("No");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Create a New Prediction</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Question / Event
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Will Arsenal win the league this season?"
            required
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Description (optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details..."
            rows="4"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Option 1
          </label>
          <input
            type="text"
            value={option1}
            onChange={(e) => setOption1(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Option 2
          </label>
          <input
            type="text"
            value={option2}
            onChange={(e) => setOption2(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "30px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            End Date & Time
          </label>
          <input
            type="datetime-local"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
            style={{
              padding: "12px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#007bff",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Create Prediction
        </button>
      </form>
    </div>
  );
};

export default CreatePrediction;