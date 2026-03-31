// Pricing.jsx - Pricing plans section
// React Tip: useState is a "hook" that lets your component remember data

import { useState } from "react";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 9,
    yearlyPrice: 7,
    description: "Perfect for individuals and small projects.",
    features: ["5 Projects", "10GB Storage", "Email Support", "Basic Analytics"],
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    yearlyPrice: 23,
    description: "Best for growing teams and businesses.",
    features: ["Unlimited Projects", "100GB Storage", "Priority Support", "Advanced Analytics", "Custom Domain"],
    highlighted: true, // This plan will look different (most popular)
  },
  {
    name: "Enterprise",
    monthlyPrice: 99,
    yearlyPrice: 79,
    description: "For large teams with advanced needs.",
    features: ["Everything in Pro", "1TB Storage", "Dedicated Support", "SLA Guarantee", "SSO & Security"],
    highlighted: false,
  },
];

function Pricing() {
  // React Tip: useState(false) creates a variable "isYearly" that starts as false
  // When you call setIsYearly(true), the component re-renders with the new value
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Simple Pricing</h2>
          <p className="text-gray-500 text-lg mb-8">No hidden fees. Cancel anytime.</p>

          {/* Toggle: Monthly / Yearly */}
          <div className="flex items-center justify-center gap-4">
            <span className={`font-medium ${!isYearly ? "text-indigo-600" : "text-gray-400"}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              // React Tip: onClick runs a function when you click the element
              className={`relative w-14 h-7 rounded-full transition-colors ${
                isYearly ? "bg-indigo-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  isYearly ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`font-medium ${isYearly ? "text-indigo-600" : "text-gray-400"}`}>
              Yearly <span className="text-green-500 text-sm font-bold">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border-2 transition-all ${
                plan.highlighted
                  ? "border-indigo-500 bg-indigo-600 text-white shadow-xl scale-105"
                  : "border-gray-100 bg-white text-gray-900 shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <span className="inline-block bg-white text-indigo-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
                  MOST POPULAR
                </span>
              )}

              <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? "text-indigo-200" : "text-gray-400"}`}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-extrabold">
                  ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className={`text-sm ml-1 ${plan.highlighted ? "text-indigo-200" : "text-gray-400"}`}>/mo</span>
              </div>

              {/* Feature List */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <span className={plan.highlighted ? "text-indigo-200" : "text-indigo-500"}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
