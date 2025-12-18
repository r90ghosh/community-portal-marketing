import React from 'react';

const features = [
  { label: "Community Chat", icon: "💬" },
  { label: "Amenity Bookings", icon: "📅" },
  { label: "Local Marketplace", icon: "🛍️" },
  { label: "Security Updates", icon: "🛡️" },
];

const FeaturesSection = () => {
  return (
    <section className="bg-white py-16 px-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">Disconnected neighbors?</h2>
      <p className="text-gray-500 mb-10">One app to unify and simplify.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {features.map((f, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="text-4xl mb-2">{f.icon}</div>
            <p className="text-sm text-gray-700">{f.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <a href="#events" className="text-indigo-600 hover:underline font-medium">Join events</a>
      </div>
    </section>
  );
};

export default FeaturesSection;
