// 📁 File: pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-100 font-sans">
      {/* Header */}
    <header className="py-4 px-6 shadow-md bg-white sticky top-0 z-10">
  <div className="max-w-7xl mx-auto flex items-center justify-between">
    
    {/* Logo on Left */}
    <div className="flex items-center space-x-2">
      <img src="/images/logo1.png" alt="Logo" className="h-20 w-20 object-contain" />
    </div>

    {/* Center Title */}
    <div className="text-center flex-1">
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-blue-900"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        MediMate
      </motion.h1>
      <p className="text-lg text-gray-600 mt-1">Your Smart Healthcare Companion</p>
    </div>

    {/* Login/Register on Right */}
    <div className="space-x-4 text-right hidden md:block">
      <Link to="/login" className="text-blue-600 font-medium hover:underline">Login</Link>
      <Link to="/register" className="text-blue-600 font-medium hover:underline">Register</Link>
    </div>

  </div>
</header>


      {/* Image Slider */}
      <main className="px-6 md:px-20 py-8">
       <Carousel
  autoPlay
  infiniteLoop
  showThumbs={false}
  interval={2000}
  showStatus={false}
  showIndicators={true}
>
  <div>
    <img
      src="/images/slider1.png"
      alt="Slide 1"
      className="w-full max-h-[450px] object-cover"
    />
    <p className="text-center text-lg mt-2 font-medium">24/7 AI Health Assistant</p>
  </div>

  <div>
    <img
      src="/images/slider2.png"
      alt="Slide 2"
      className="w-full max-h-[450px] object-cover"
    />
    <p className="text-center text-lg mt-2 font-medium">Smart Symptom Checker</p>
  </div>

  <div>
    <img
      src="/images/slider3.png"
      alt="Slide 3"
      className="w-full max-h-[450px] object-cover"
    />
    <p className="text-center text-lg mt-2 font-medium">Emergency Help & Monitoring</p>
  </div>
</Carousel>


        {/* Feature Section */}
        <section className="mt-12 text-center">
          <h2 className="text-3xl font-semibold mb-6 text-blue-700">What We Offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <motion.div 
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <img src="/icons/checker.png" alt="AI Symptom Checker" className="mx-auto h-20 mb-4"/>
              <h3 className="text-lg font-bold text-blue-600">AI Symptom Checker</h3>
              <p className="text-gray-600">Describe your symptoms and get probable conditions.</p>
            </motion.div>
            <motion.div 
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <img src="/icons/chatbot.png" alt="Chatbot" className="mx-auto h-20 mb-4"/>
              <h3 className="text-lg font-bold text-blue-600">Medical Chatbot</h3>
              <p className="text-gray-600">Chat with an AI doctor trained on medical data.</p>
            </motion.div>
            <motion.div 
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <img src="/icons/emergency.png" alt="Emergency Alerts" className="mx-auto h-20 mb-4"/>
              <h3 className="text-lg font-bold text-blue-600">Emergency Alerts</h3>
              <p className="text-gray-600">Trigger SOS alerts and share your location instantly.</p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;