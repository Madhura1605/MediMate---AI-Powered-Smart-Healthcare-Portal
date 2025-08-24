import React, { useState } from "react";
import Sidebar from "../components/Sidebar1";
import FloatingChatbot from "../components/FloatingChatbot";

const DiseaseRiskPredictor = () => {
  const [form, setForm] = useState({
    age: "",
    weight: "",
    height: "",
    activityLevel: "",
    smoking: "",
    alcohol: "",
    familyHistory: "",
    geneticDiseases: [],
  });

  const [prediction, setPrediction] = useState("");
  const [probabilities, setProbabilities] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      geneticDiseases: checked
        ? [...prev.geneticDiseases, value]
        : prev.geneticDiseases.filter((disease) => disease !== value),
    }));
  };

  const simulatePrediction = () => {
    const diseases = ["Diabetes", "Hypertension", "Cancer", "Heart Disease", "Asthma"];
    let scores = diseases.map((disease) => {
      let score = 0;
      if (form.familyHistory === "yes" && form.geneticDiseases.includes(disease)) score += 2;
      if (form.smoking === "yes" && disease === "Cancer") score += 1.5;
      if (form.alcohol === "yes" && disease === "Heart Disease") score += 1.5;
      if (form.activityLevel === "low" && ["Diabetes", "Hypertension"].includes(disease)) score += 1;
      if (form.age > 50 && disease !== "Asthma") score += 1;
      return score;
    });

    const total = scores.reduce((a, b) => a + b, 0) || 1;
    const probs = scores.map((s, i) => [diseases[i], s / total]);

    probs.sort((a, b) => b[1] - a[1]);
    setPrediction(probs[0][0]);
    setProbabilities(probs);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    simulatePrediction();
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-10 bg-gray-100">
        <h1 className="text-2xl font-bold mb-6">AI Disease Risk Predictor</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div>
            <label className="block mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Height (cm)</label>
            <input
              type="number"
              name="height"
              value={form.height}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1">Activity Level</label>
            <select
              name="activityLevel"
              value={form.activityLevel}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select</option>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Smoking?</label>
            <select
              name="smoking"
              value={form.smoking}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Alcohol Consumption?</label>
            <select
              name="alcohol"
              value={form.alcohol}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="block mb-1">Family History of Disease?</label>
            <select
              name="familyHistory"
              value={form.familyHistory}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {form.familyHistory === "yes" && (
            <div className="col-span-2">
              <label className="block mb-2">Genetic Diseases</label>
              <div className="flex flex-wrap gap-4">
                {["Diabetes", "Hypertension", "Cancer", "Heart Disease", "Asthma"].map(
                  (disease) => (
                    <label key={disease} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        value={disease}
                        checked={form.geneticDiseases.includes(disease)}
                        onChange={handleCheckboxChange}
                      />
                      <span>{disease}</span>
                    </label>
                  )
                )}
              </div>
            </div>
          )}

          <div className="col-span-2 mt-6">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
            >
              Predict Disease Risk
            </button>
          </div>
        </form>

        {prediction && (
          <div className="mt-6 bg-white p-6 rounded shadow">
            <h2 className="text-xl font-semibold mb-2">Top Predicted Disease:</h2>
            <p className="text-lg text-blue-700 font-bold">{prediction}</p>

            {probabilities.length > 0 && (
              <div className="mt-4">
                <h3 className="font-semibold mb-1">All Predictions:</h3>
                <ul className="list-disc list-inside">
                  {probabilities.map(([disease, prob], idx) => (
                    <li key={idx}>
                      {disease} — {(prob * 100).toFixed(2)}%
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
      <FloatingChatbot />
    </div>
  );
};

export default DiseaseRiskPredictor;
