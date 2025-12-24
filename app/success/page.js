"use client";

import { motion } from "framer-motion";
import { Quote, TrendingUp, Users, Target, Star, Award } from "lucide-react";

export default function Success() {
  const caseStudies = [
    {
      company: "TechCorp",
      industry: "SaaS",
      challenge: "Low user engagement and high churn rate",
      solution: "Complete platform redesign with enhanced UX",
      results: "300% increase in engagement, 45% reduction in churn",
      metrics: [
        { label: "User Growth", value: "+250%" },
        { label: "Revenue", value: "+180%" },
        { label: "Satisfaction", value: "4.9/5" }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      company: "GlobalBrand",
      industry: "E-commerce",
      challenge: "Poor mobile conversion rates",
      solution: "Mobile-first redesign & performance optimization",
      results: "Mobile conversions increased by 220%",
      metrics: [
        { label: "Mobile Sales", value: "+220%" },
        { label: "Page Speed", value: "-60%" },
        { label: "Bounce Rate", value: "-45%" }
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      company: "InnovateCo",
      industry: "FinTech",
      challenge: "Complex onboarding process",
      solution: "Streamlined UX with interactive tutorials",
      results: "Onboarding completion increased from 30% to 85%",
      metrics: [
        { label: "Completion", value: "+183%" },
        { label: "Support Calls", value: "-70%" },
        { label: "NPS Score", value: "+40" }
      ],
      color: "from-green-500 to-emerald-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      content: "Their team transformed our platform completely. The results speak for themselves!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Director, GlobalBrand",
      content: "Exceptional work. They understood our vision and delivered beyond expectations.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Product Lead, InnovateCo",
      content: "Professional, creative, and results-driven. Best decision we made for our digital presence.",
      rating: 5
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
            Success <span className="text-blue-600">Stories</span>
          </motion.h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            See how we've helped businesses transform their digital presence and achieve remarkable results.
          </p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-4 bg-white rounded-2xl shadow-xl p-6"
          >
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-left">
              <div className="font-semibold">Client Satisfaction Rate</div>
              <div className="text-gray-600">Based on 500+ projects</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Featured Case Studies</h2>
          
          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/3">
                      <div className={`h-48 rounded-2xl bg-gradient-to-r ${study.color} flex items-center justify-center mb-6`}>
                        <div className="text-white text-4xl font-bold">{study.company.charAt(0)}</div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-2xl font-bold">{study.company}</h3>
                          <p className="text-gray-600">{study.industry}</p>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {study.metrics.map((metric, idx) => (
                            <div key={idx} className="text-center">
                              <div className="text-xl font-bold text-gray-900">{metric.value}</div>
                              <div className="text-sm text-gray-600">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:w-2/3">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Challenge</h4>
                          <p className="text-gray-600">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">Solution</h4>
                          <p className="text-gray-600">{study.solution}</p>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl">
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Results</h4>
                        <p className="text-xl font-bold text-blue-600">{study.results}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-lg"
              >
                <Quote className="w-12 h-12 text-blue-600 mb-6 opacity-20" />
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg mb-8">{testimonial.content}</p>
                
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-12"
        >
          <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-8 opacity-90">Join hundreds of satisfied clients who transformed their business with us</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all">
            Start Your Journey
          </button>
        </motion.div>
      </section>
    </div>
  );
}