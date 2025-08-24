const fs = require("fs");
const path = require("path");

// Load dataset from file
const datasetPath = path.join(__dirname, "..", "data", "health_dataset.json");
const dataset = JSON.parse(fs.readFileSync(datasetPath, "utf8"));

// Define greetings
const greetings = ["hi", "hello", "hey", "good morning", "good evening", "greetings","thank you"];

const findDiseaseResponse = (message) => {
  const userMessage = message?.toLowerCase().trim();

  if (greetings.some(greet => userMessage.includes(greet))) {
    return {
      type: "greeting",
      response: "Hello! I’m your healthcare assistant. Ask me about any disease or symptom!"
    };
  }

  // Match disease name or keywords or symptoms
  const match = dataset.find(entry => {
    const disease = entry.disease?.toLowerCase();
    const keywords = entry.keywords?.map(k => k.toLowerCase()) || [];
    const symptoms = entry.symptoms?.map(s => s.toLowerCase()) || [];

    return (
      disease === userMessage ||
      keywords.some(k => userMessage.includes(k)) ||
      symptoms.some(s => userMessage.includes(s))
    );
  });

  if (match) {
  return {
  type: "disease",
  response: `**${match.disease}**<br /><br />
🧾 <i>Description:</i> ${match.description}<br /><br />
🩺 <i>Symptoms:</i><br />${match.symptoms.join("<br />")}<br /><br />
💊 <i>Treatment:</i><br />${match.treatment}`
};
  }

  return {
    type: "unknown",
    response: "❓ Sorry, I couldn't understand that. Try asking about a disease name or symptom like 'cough' or 'malaria'."
  };
};

// Main controller function
exports.handleChatRequest = (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Invalid message format' });
  }

  try {
    const reply = findDiseaseResponse(message);
    return res.json({ reply: reply.response });
  } catch (error) {
    console.error("Chatbot error:", error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};