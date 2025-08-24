import React, { useState } from "react";
import responses from "../responses.json"; // make sure this file exists in /src

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([
    { sender: "bot", text: responses.symptom[lang] },
  ]);

  const speak = (text) => {
    const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);

  // List all voices
  const voices = synth.getVoices();

  // Choose matching voice
  const langVoice =
    voices.find((v) => v.lang === (lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-US")) ||
    voices.find((v) => v.lang.startsWith(lang)) ||
    voices[0]; // fallback

  if (langVoice) utter.voice = langVoice;
  utter.lang = langVoice.lang;

  synth.speak(utter);
  };

  const getReply = (msg) => {
    msg = msg.toLowerCase();

    if (lang === "en") {
      if (msg.includes("symptom")) return responses.symptom.en;
      if (msg.includes("profile")) return responses.profile.en;
      if (msg.includes("risk")) return responses.risk.en;
      if (msg.includes("setting")) return responses.settings.en;
      if (msg.includes("emergency") || msg.includes("sos"))
        return responses.emergency.en;
    }

    if (lang === "hi") {
      if (msg.includes("लक्षण") || msg.includes("तपास"))
        return responses.symptom.hi;
      if (msg.includes("प्रोफ़ाइल") || msg.includes("प्रोफाइल"))
        return responses.profile.hi;
      if (msg.includes("जोखिम") || msg.includes("रोग"))
        return responses.risk.hi;
      if (msg.includes("सेटिंग") || msg.includes("भाषा"))
        return responses.settings.hi;
      if (msg.includes("आपात") || msg.includes("sos"))
        return responses.emergency.hi;
    }

    if (lang === "mr") {
      if (msg.includes("लक्षण") || msg.includes("तपास"))
        return responses.symptom.mr;
      if (msg.includes("प्रोफाइल")) return responses.profile.mr;
      if (msg.includes("धोका") || msg.includes("रोग")) return responses.risk.mr;
      if (msg.includes("सेटिंग") || msg.includes("भाषा"))
        return responses.settings.mr;
      if (msg.includes("आपत्काल") || msg.includes("sos"))
        return responses.emergency.mr;
    }

    return {
      en: "Sorry, I didn’t get that.",
      hi: "माफ़ कीजिए, मैं समझ नहीं पाया।",
      mr: "माफ करा, मला समजले नाही.",
    }[lang];
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    const botMsg = { sender: "bot", text: getReply(input) };
    setChat((prev) => [...prev, userMsg, botMsg]);
    speak(botMsg.text);
    setInput("");
  };

  const startListening = () => {
    const recognition =
      new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-US";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  return (
    <>
      {/* Floating circular chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white text-2xl rounded-full flex items-center justify-center shadow-lg hover:bg-indigo-700 z-50"
          title="Open Chat"
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-xl shadow-2xl border border-gray-300 flex flex-col z-50">
          {/* Header */}
          <div className="bg-indigo-600 text-white p-3 flex justify-between items-center rounded-t-xl">
            <span className="font-semibold">🩺 MediMate</span>
            <div className="flex items-center gap-2">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="text-black rounded px-1 py-0.5 text-sm"
              >
                <option value="en">EN</option>
                <option value="hi">हि</option>
                <option value="mr">म</option>
              </select>
              <button onClick={() => setIsOpen(false)} className="text-white text-lg font-bold">
                ×
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto max-h-80 p-3 space-y-2">
            {chat.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm p-2 rounded-lg max-w-[90%] ${
                  msg.sender === "user"
                    ? "ml-auto bg-blue-100 text-right"
                    : "mr-auto bg-gray-100 text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="flex border-t p-2 gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type here..."
              className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none"
            />
            <button
              onClick={startListening}
              className="text-gray-700 text-lg hover:text-black"
              title="Speak"
            >
              🎤
            </button>
            <button
              onClick={handleSend}
              className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;