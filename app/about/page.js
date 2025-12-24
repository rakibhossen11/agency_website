"use client";

import { motion } from "framer-motion";
import { Award, Globe, Target, Users, Heart, Rocket } from "lucide-react";

export default function About() {
  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "50+", label: "Team Members" },
    { value: "10+", label: "Years Experience" },
  ];

  const values = [
    { icon: <Target className="w-8 h-8" />, title: "Excellence", desc: "We strive for perfection in every project" },
    { icon: <Heart className="w-8 h-8" />, title: "Passion", desc: "We love what we do and it shows" },
    { icon: <Users className="w-8 h-8" />, title: "Collaboration", desc: "Your success is our success" },
    { icon: <Globe className="w-8 h-8" />, title: "Innovation", desc: "Always pushing boundaries" },
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              We Shape <span className="text-blue-600">Digital Futures</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A passionate team of creatives, strategists, and technologists dedicated to building remarkable digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="text-blue-600 mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Philosophy */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Philosophy</h2>
              <p className="text-gray-600 text-lg mb-4">
                We believe that great digital experiences come from understanding people. By combining human insights with cutting-edge technology, we create solutions that are both beautiful and effective.
              </p>
              <p className="text-gray-600 text-lg">
                Our team of experts works collaboratively to ensure every project exceeds expectations. We're not just service providers; we're partners in your success.
              </p>
            </div>
            <div className="relative">
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}