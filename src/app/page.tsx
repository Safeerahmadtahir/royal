"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center text-center min-h-screen bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100">
      <img
        src="/hero.jpg"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative z-10 px-6">
        <h1 className="text-5xl font-extrabold text-purple-900 mb-4 animate-pulse">
          Welcome to my site
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto mb-8">
       safeer 
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <h2 className="font-bold text-xl mb-2">Fast</h2>
            <p className="text-gray-600">Optimized performance for smooth browsing experience.</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <h2 className="font-bold text-xl mb-2">Modern</h2>
            <p className="text-gray-600">Clean design with gradients, animations, and stylish layouts.</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition">
            <h2 className="font-bold text-xl mb-2">Responsive</h2>
            <p className="text-gray-600">Works perfectly on mobile, tablet, and desktop devices.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
