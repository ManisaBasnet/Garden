// src/components/home-page/FeatureCard.jsx
import React from 'react';

const FeatureCard = ({ title, desc, icon }) => {
  return (
    <div className="bg-green-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition">
      <div className="bg-green-100 text-green-700 p-4 rounded-full inline-block mb-4">
        {/* Directly render the Lucide React icon component */}
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
};

export default FeatureCard;