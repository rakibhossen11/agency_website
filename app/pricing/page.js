"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, Zap, Rocket } from "lucide-react";
import { useState } from "react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      name: "Starter",
      price: { monthly: "$2,999", yearly: "$2,699" },
      description: "Perfect for startups and small businesses",
      features: [
        "Up to 5 pages website",
        "Basic SEO setup",
        "3 design revisions",
        "1 month support",
        "Mobile responsive",
        "Basic analytics"
      ],
      notIncluded: [
        "E-commerce functionality",
        "Custom web applications",
        "Priority support",
        "Advanced animations"
      ],
      icon: <Zap className="w-8 h-8" />,
      color: "from-blue-400 to-blue-600",
      popular: false
    },
    {
      name: "Professional",
      price: { monthly: "$6,999", yearly: "$6,299" },
      description: "For growing businesses with advanced needs",
      features: [
        "Up to 15 pages website",
        "Advanced SEO",
        "Unlimited revisions",
        "6 months support",
        "E-commerce ready",
        "Advanced analytics",
        "Custom animations",
        "Content management system"
      ],
      notIncluded: [
        "Enterprise security",
        "Custom SaaS development",
        "24/7 phone support"
      ],
      icon: <Sparkles className="w-8 h-8" />,
      color: "from-purple-400 to-purple-600",
      popular: true
    },
    {
      name: "Enterprise",
      price: { monthly: "$14,999", yearly: "$13,499" },
      description: "Complete solutions for large organizations",
      features: [
        "Unlimited pages",
        "Enterprise SEO",
        "Dedicated project manager",
        "12 months support",
        "Custom web applications",
        "Enterprise security",
        "24/7 priority support",
        "Performance optimization",
        "Team training",
        "Custom integrations"
      ],
      notIncluded: [],
      icon: <Rocket className="w-8 h-8" />,
      color: "from-orange-400 to-orange-600",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Simple, <span className="text-blue-600">Transparent</span> Pricing
          </motion.h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Choose the perfect plan for your business. All plans include our core features with flexible options.
          </p>
          
          {/* Billing Toggle */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center bg-gray-200 rounded-full p-1 mb-12"
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === "monthly" 
                  ? "bg-white text-gray-900 shadow-lg" 
                  : "text-gray-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === "yearly" 
                  ? "bg-white text-gray-900 shadow-lg" 
                  : "text-gray-600"
              }`}
            >
              Yearly <span className="text-green-500 text-sm">(Save 10%)</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={`relative bg-white rounded-3xl shadow-xl overflow-hidden ${
                  plan.popular ? "ring-2 ring-purple-500" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 font-bold">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8 pt-12">
                  <div className={`text-white p-4 rounded-xl bg-gradient-to-r ${plan.color} w-fit mb-6`}>
                    {plan.icon}
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-8">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price[billingCycle]}
                    </span>
                    <span className="text-gray-600">/month</span>
                    {billingCycle === "yearly" && (
                      <div className="text-green-500 text-sm font-semibold mt-2">
                        Save 10% with annual billing
                      </div>
                    )}
                  </div>
                  
                  <button className={`w-full py-4 rounded-xl font-bold mb-8 transition-all ${
                    plan.popular 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}>
                    Get Started
                  </button>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">What's included:</h4>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.notIncluded.length > 0 && (
                      <>
                        <h4 className="font-semibold text-gray-900 mt-6">Not included:</h4>
                        {plan.notIncluded.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3 opacity-60">
                            <X className="w-5 h-5 text-gray-400" />
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Can I upgrade or downgrade my plan?", a: "Yes, you can change plans at any time." },
              { q: "Do you offer custom pricing?", a: "Absolutely! Contact us for tailored solutions." },
              { q: "What's your refund policy?", a: "30-day money-back guarantee on all plans." },
              { q: "How long does setup take?", a: "Typically 2-4 weeks depending on plan complexity." },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <h3 className="text-xl font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}