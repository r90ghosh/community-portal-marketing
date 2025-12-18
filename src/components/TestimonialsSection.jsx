import React from 'react';

const testimonials = [
  {
    name: "Sarah Thompson",
    role: "Verified Resident",
    quote: "Brings our community together",
  },
  {
    name: "Lisa Patel",
    role: "Neighbor",
    quote: "The app makes it easy to book amenities",
  },
  {
    name: "Mark Davis",
    role: "Policeaccounty",
    quote: "It’s great for finding out about local services",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-white py-16 px-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-10">Resident testimonials</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-gray-50 p-6 rounded-lg shadow text-left">
            <p className="text-lg font-semibold text-gray-800">{t.name}</p>
            <p className="text-sm text-gray-500 mb-3">{t.role}</p>
            <p className="text-gray-700 text-sm italic">“{t.quote}”</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
