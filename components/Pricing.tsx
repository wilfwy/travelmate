"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Base",
      price: "Free",
      desc: "Perfect for casual explorers looking to start their journey.",
      features: ["5 matches per month", "Standard profiles", "Public itineraries"],
    },
    {
      name: "Premium",
      price: "$19",
      desc: "For serious nomads who value time and deeper connections.",
      features: [
        "Unlimited matching",
        "Biometric verification badge",
        "Priority match ranking",
        "Private planning tools",
        "24/7 Concierge access",
      ],
      popular: true,
    },
  ];

  return (
    <section id="pricing" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-text-primary tracking-tighter mb-4">
            Simple Pricing
          </h2>
          <p className="text-text-muted">No hidden fees, just pure exploration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`glass-card p-10 md:p-14 rounded-[3rem] flex flex-col items-start relative overflow-hidden ${
                plan.popular ? "border-accent/40" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-8 right-8 bg-accent text-background text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <h3 className="font-display text-2xl text-text-primary mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-display font-bold text-text-primary">
                  {plan.price}
                </span>
                {plan.price !== "Free" && (
                  <span className="text-text-muted text-sm">/ month</span>
                )}
              </div>
              <p className="text-sm text-text-muted mb-10 leading-relaxed max-w-[240px]">
                {plan.desc}
              </p>

              <div className="space-y-4 mb-12 flex-grow">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-4 text-sm text-text-primary/80">
                    <Check size={16} className="text-accent shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`btn-ghost w-full py-4 text-base ${plan.popular ? "btn-accent" : ""}`}>
                {plan.price === "Free" ? "Get Started" : "Upgrade Now"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
