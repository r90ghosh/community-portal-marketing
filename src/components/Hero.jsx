import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-4">
          Your Neighborhood,<br className="hidden sm:inline" /> Digitally Connected
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Community chat. Amenity bookings. Local services. In one secure place built for your neighborhood.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#features" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium">Explore Demo</a>
          <a href="#download" className="text-indigo-600 hover:underline font-medium">Get the App</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
