import React from 'react';

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="bg-gray-50 py-16 px-6 text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-10">How It Works</h2>
      <div className="flex flex-col sm:flex-row justify-center gap-10 text-sm font-medium text-gray-700">
        <div>
          <p className="text-3xl mb-2">1️⃣</p>
          <p>Sign up & verify</p>
        </div>
        <div>
          <p className="text-3xl mb-2">2️⃣</p>
          <p>Connect with neighbors</p>
        </div>
        <div>
          <p className="text-3xl mb-2">3️⃣</p>
          <p>Access everything</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
