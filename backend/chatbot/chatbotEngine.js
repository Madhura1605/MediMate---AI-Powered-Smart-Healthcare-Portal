const fs = require("fs");
const path = require("path");

// Load the dataset once when the server starts
const dataPath = path.join(__dirname, "..", "health_dataset.json");
const diseaseData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// Simple keyword-based matching
function findDiseaseResponse(message) {
  const lowerMsg = message.toLowerCase();

  for (let disease of diseaseData) {
    const keywords = [
      disease.name,
      ...(disease.symptoms || [])
    ].map((k) => k.toLowerCase());

    if (keywords.some((k) => lowerMsg.includes(k))) {
      return `🩺 **${disease.name}**\n\n${disease.about}\n\n**Symptoms:** ${disease.symptoms.join(", ")}\n**Treatment:** ${disease.treatment}`;
    }
  }

  return "❓ Sorry, I couldn't identify a disease related to your query. Please try rephrasing.";
}

exports.handleChatRequest = (req, res) => {
  try {
    const messages = req.body.messages;
    const lastUserMessage = messages[messages.length - 1]?.content || "";

    const reply = findDiseaseResponse(lastUserMessage);
    res.json({ reply });
  } catch (error) {
    console.error("Error processing chatbot request:", error);
    res.status(500).json({ reply: "⚠️ Server error occurred." });
  }
};