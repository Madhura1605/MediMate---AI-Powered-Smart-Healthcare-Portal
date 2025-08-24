import React, { useState, useEffect, useRef } from "react";
import Layout from "../components/Layout";
import FloatingChatbot from "../components/FloatingChatbot";

const AIChatbot = () => {
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hi! I'm your AI health assistant. How can I help you today?" },
  ]);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => setUserInput(event.results[0][0].transcript);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const speak = (text) => {
    const synth = window.speechSynthesis;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    synth.speak(utter);
  };

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const newMessages = [...messages, { type: "user", text: userInput }];
    setMessages(newMessages);
    setUserInput("");

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userInput }),
      });

      const data = await response.json();
      const botReply = data.reply;

      setMessages((prev) => [...prev, { type: "bot", text: botReply }]);
      speak(botReply);
    } catch (error) {
      console.error("API error:", error);
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "⚠️ Sorry, I'm currently unable to fetch health advice. Please try again later.",
        },
      ]);
    }
  };

  const handleMicClick = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-6">
        <div className="bg-white shadow-2xl rounded-xl w-full max-w-3xl h-[600px] flex flex-col">
          <div className="bg-indigo-600 text-white p-4 rounded-t-xl text-lg font-semibold text-center">
            AI Health Chatbot 🤖
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl w-fit break-words text-sm sm:text-base ${
                  msg.type === "user"
                    ? "ml-auto bg-blue-100 text-right"
                    : "mr-auto bg-gray-100 text-left"
                }`}
                dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, "<br>") }}
              ></div>
            ))}
          </div>

          <div className="flex items-center border-t p-3 gap-2">
            <input
              type="text"
              value={isListening ? "Listening..." : userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={isListening}
              placeholder="Type your message..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={handleMicClick}
              className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-lg"
              title="Speak"
            >
              🎙️
            </button>
            <button
              onClick={handleSend}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
        <FloatingChatbot />
      </div>
    </Layout>
  );
};

export default AIChatbot;