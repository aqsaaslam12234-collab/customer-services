
import React from 'react';

const Banner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white py-16 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Customer Management System</h1>
        <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
          Scale your business with actionable customer insights. Effortlessly manage relationships and track sales performance in one place.
        </p>
      </div>
    </div>
  );
};

export default Banner;
