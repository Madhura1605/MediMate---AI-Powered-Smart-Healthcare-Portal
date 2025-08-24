import React, { useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import FloatingChatbot from "../components/FloatingChatbot";

const symptomsList = [
  "abdominal_pain", "bloating", "blurred_vision", "breathlessness", "chest_pain",
  "chills", "cough", "coughing_blood", "dark_urine", "dizziness", "fatigue",
  "fever", "frequent_urination", "headache", "itching", "joint_pain",
  "loss_of_smell", "nausea", "night_sweats", "sensitivity_to_light",
  "shortness_of_breath", "sneezing", "sore_throat", "stiffness",
  "sweating", "swelling", "vomiting", "weight_loss", "yellow_skin"
];

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleCheck = async () => {
    if (selectedSymptoms.length === 0) {
      setError("⚠️ Please select at least one symptom.");
      setResult(null);
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:5000/predict", {
        symptoms: selectedSymptoms,
      });

      setResult(response.data);
      setError("");
    } catch (err) {
      setError("❌ Error connecting to prediction server.");
      setResult(null);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-100 to-blue-200 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl">
          <h1 className="text-4xl font-bold text-center text-blue-700 mb-6">
            🩺 Symptom Checker
          </h1>

          <p className="text-gray-600 text-center mb-4">
            Select your symptoms to get a prediction of possible diseases.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-2 max-h-80 overflow-y-auto border p-3 rounded">
            {symptomsList.map((symptom) => (
              <label key={symptom} className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedSymptoms.includes(symptom)}
                  onChange={() => handleSymptomToggle(symptom)}
                />
                <span className="capitalize">{symptom.replace(/_/g, " ")}</span>
              </label>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-1 mb-3">
            ⚠️ Please select at least 2–3 symptoms for better accuracy.
          </p>

          <button
            onClick={handleCheck}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            🔍 Check Symptoms
          </button>

          {error && (
            <div className="mt-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
              {error}
            </div>
          )}

          {result && (
            <div className="mt-6 space-y-5">
              {/* Predictions */}
              {result.predictions?.length > 0 && (
                <div className="p-4 border-l-4 border-green-400 bg-green-100 text-green-800 rounded">
                  <h2 className="font-semibold mb-2">🧬 Predicted Diseases:</h2>
                  <ul className="list-disc pl-5 space-y-1">
                    {result.predictions.map((item, index) => (
                      <li key={index}>
                        {item.disease}
                        {item.probability !== undefined && (
                          <>
                            {" — "}
                            <span className="font-medium">
                              {(item.probability * 100).toFixed(2)}%
                            </span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Indicators */}
              {result.key_indicators?.length > 0 && (
                <div className="p-4 border-l-4 border-blue-400 bg-blue-100 text-blue-800 rounded">
                  <h2 className="font-semibold mb-2">🔎 Key Indicators:</h2>
                  <ul className="list-disc pl-5 space-y-1">
                    {result.key_indicators.map((item, index) => (
                      <li key={index}>
                        <span className="capitalize">{item.symptom.replace(/_/g, " ")}</span> —{" "}
                        {item.present ? "Present" : "Not present"}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tips */}
              {result.tips?.length > 0 && (
                <div className="p-4 border-l-4 border-yellow-400 bg-yellow-100 text-yellow-800 rounded">
                  <h2 className="font-semibold mb-2">💡 Health Tips:</h2>
                  <ul className="list-disc pl-5 space-y-1">
                    {result.tips.map((tip, index) => (
                      <li key={index}>
                        <span className="capitalize">{tip.symptom.replace(/_/g, " ")}:</span>{" "}
                        {tip.tip}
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
    </Layout>
  );
};

export default SymptomChecker;
