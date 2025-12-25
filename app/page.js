"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { 
  ArrowRight, CheckCircle, Star, TrendingUp, Users, Zap, 
  Code, Smartphone, Globe, Database, Shield, Cpu,
  Play, Terminal, Layers, Palette, Monitor,
  Mail, Calendar, Briefcase, Award, Target, Clock,
  ChevronRight, Github, Figma, Phone, MessageSquare, Download,
  SquareTerminal, FileCode, Server, GitBranch, Smartphone as PhoneIcon,
  CheckSquare, Brain, Eye, Rocket, Wifi, ShieldCheck,
  BarChart, Cloud, Cpu as CpuIcon, Code2
} from "lucide-react";
import TechnologyStacks from "./components/TechnologyStacks";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  // Services
  const services = [
    { 
      icon: <Globe className="w-8 h-8" />, 
      title: "Web Development", 
      desc: "Modern, responsive websites with cutting-edge technologies",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: <Smartphone className="w-8 h-8" />, 
      title: "Mobile Apps", 
      desc: "iOS & Android apps with native performance",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: <Terminal className="w-8 h-8" />, 
      title: "Programming", 
      desc: "Custom software solutions and APIs",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: <Database className="w-8 h-8" />, 
      title: "Backend Systems", 
      desc: "Scalable server architecture and databases",
      color: "from-orange-500 to-red-500"
    },
    { 
      icon: <Shield className="w-8 h-8" />, 
      title: "Security", 
      desc: "Enterprise-grade security implementation",
      color: "from-indigo-500 to-blue-500"
    },
    { 
      icon: <GitBranch className="w-8 h-8" />, 
      title: "DevOps", 
      desc: "CI/CD pipelines and cloud infrastructure",
      color: "from-teal-500 to-cyan-500"
    }
  ];

  // Technologies - Using simple text for logos
  const technologies = [
    { name: "React/Next.js", logo: "⚛️", color: "bg-cyan-500" },
    { name: "Node.js", logo: "🟢", color: "bg-green-500" },
    { name: "TypeScript", logo: "TS", color: "bg-blue-500" },
    { name: "Python", logo: "Py", color: "bg-yellow-500" },
    { name: "Flutter", logo: "📱", color: "bg-sky-500" },
    { name: "Firebase", logo: "🔥", color: "bg-orange-500" },
    { name: "MongoDB", logo: "🍃", color: "bg-green-600" },
    { name: "AWS", logo: "☁️", color: "bg-orange-600" },
  ];

  // Developers Team
  const team = [
    { name: "Alex Chen", role: "Full-Stack Dev", expertise: "React, Node.js", exp: "5+ years" },
    { name: "Maria Garcia", role: "Mobile Expert", expertise: "Flutter, React Native", exp: "4+ years" },
    { name: "David Kim", role: "Backend Engineer", expertise: "Python, Django", exp: "6+ years" },
    { name: "Sarah Johnson", role: "UI/UX Designer", expertise: "Figma, Webflow", exp: "3+ years" },
  ];

  // Working Demo Projects
  const demos = [
    { 
      title: "E-commerce Platform", 
      description: "Full-stack online store with cart, payments, and admin dashboard",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      codeUrl: "#",
      imageColor: "from-blue-400 to-purple-500"
    },
    { 
      title: "Task Management App", 
      description: "Collaborative project management with real-time updates",
      tech: ["Next.js", "Socket.io", "PostgreSQL", "Redis"],
      liveUrl: "#",
      codeUrl: "#",
      imageColor: "from-green-400 to-teal-500"
    },
    { 
      title: "Fitness Tracker", 
      description: "Mobile app with workout plans and progress tracking",
      tech: ["Flutter", "Firebase", "GraphQL", "Maps API"],
      liveUrl: "#",
      codeUrl: "#",
      imageColor: "from-orange-400 to-red-500"
    }
  ];

  // Programs/Services Packages
  const programs = [
    {
      name: "Starter Package",
      price: "$1,499",
      period: "one-time",
      features: [
        "5-page responsive website",
        "Basic SEO setup",
        "Contact form integration",
        "1 month support",
        "Mobile optimization"
      ],
      bestFor: "Small businesses & startups"
    },
    {
      name: "Growth Package",
      price: "$3,999",
      period: "one-time",
      features: [
        "15-page custom website",
        "Advanced SEO",
        "CMS integration",
        "6 months support",
        "Performance optimization",
        "Analytics dashboard",
        "E-commerce ready"
      ],
      popular: true,
      bestFor: "Growing businesses"
    },
    {
      name: "Enterprise Suite",
      price: "$9,999+",
      period: "custom",
      features: [
        "Full-stack development",
        "Mobile app included",
        "Custom CMS",
        "1 year support",
        "24/7 monitoring",
        "API development",
        "Team training",
        "DevOps setup"
      ],
      bestFor: "Large organizations"
    }
  ];

  // Process Steps
  const processSteps = [
    { number: "01", title: "Discovery", description: "Requirements analysis & planning" },
    { number: "02", title: "Design", description: "Wireframing & UI/UX design" },
    { number: "03", title: "Development", description: "Coding & implementation" },
    { number: "04", title: "Testing", description: "Quality assurance & debugging" },
    { number: "05", title: "Launch", description: "Deployment & go-live" },
    { number: "06", title: "Support", description: "Maintenance & updates" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <motion.h1 
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
            >
              Build <span className="text-blue-600">Digital Solutions</span> That Scale
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto"
            >
              We craft exceptional websites, mobile apps, and software solutions using modern technologies. From concept to deployment, we deliver quality.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link 
                href="#contact" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Start Project <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="#demos" 
                className="bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold border border-gray-300 hover:border-gray-400 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" /> View Demos
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            >
              {[
                { value: "150+", label: "Projects Completed" },
                { value: "40+", label: "Happy Clients" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "24/7", label: "Support Available" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg"
                >
                  <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive development services for your digital needs
            </p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-200"
              >
                <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-r ${service.color} text-white`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <Link 
                  href={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Learn more <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Tech Stack</h2>
            <p className="text-xl text-gray-600">Modern technologies for robust solutions</p>
          </div>
          
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex flex-col items-center justify-center"
              >
                <div className={`${tech.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mb-3 shadow-lg`}>
                  {tech.logo}
                </div>
                <span className="text-sm text-gray-700 text-center font-medium">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Demos Section */}
      <section id="demos" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Working Demos</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our live project demonstrations
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {demos.map((demo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all"
              >
                <div className={`h-48 bg-gradient-to-r ${demo.imageColor} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-4xl font-bold">{demo.title.charAt(0)}</div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{demo.title}</h3>
                  <p className="text-gray-600 mb-6">{demo.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {demo.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a 
                      href={demo.liveUrl}
                      className="flex-1 bg-blue-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Live Demo
                    </a>
                    <a 
                      href={demo.codeUrl}
                      className="flex-1 border border-gray-300 text-gray-700 text-center py-3 rounded-lg font-semibold hover:border-gray-400 transition-colors flex items-center justify-center gap-2"
                    >
                      <Github className="w-5 h-5" /> Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Developers Team Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Developers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Skilled professionals dedicated to your project's success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center group hover:shadow-xl transition-all"
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <div className="text-blue-600 font-semibold mb-3">{member.role}</div>
                <div className="text-gray-600 text-sm mb-3">{member.expertise}</div>
                <div className="text-gray-500 text-sm">{member.exp} experience</div>
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">
                    View Portfolio →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs & Pricing Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Programs & Pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect package for your development needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`bg-white rounded-3xl shadow-xl overflow-hidden border-2 ${
                  program.popular ? 'border-blue-500' : 'border-transparent'
                } relative`}
              >
                {program.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center py-2 font-bold">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8 pt-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-gray-900">{program.price}</span>
                    <span className="text-gray-600 ml-2">/{program.period}</span>
                  </div>
                  
                  <div className="text-gray-600 mb-8">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">Best for:</span> {program.bestFor}
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    {program.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                    program.popular 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}>
                    Choose Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Need a custom solution?</p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700"
            >
              Contact for Custom Quote <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Development Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Structured approach ensuring quality and timely delivery
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg text-center group hover:shadow-xl transition-all"
              >
                <div className="text-4xl font-bold text-blue-600 mb-4">{step.number}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
                <div className="mt-4 h-1 w-0 group-hover:w-full bg-blue-600 transition-all duration-300 mx-auto"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Mail className="w-16 h-16 mx-auto mb-8 opacity-80" />
          
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Subscribe to our newsletter for development tips, industry insights, and project updates.
          </p>
          
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-white/30"
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                Subscribe <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            {isSubscribed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-green-500/20 rounded-lg border border-green-500/30"
              >
                ✅ Thank you for subscribing!
              </motion.div>
            )}
            
            <p className="text-sm opacity-75 mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Build Something Amazing?</h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Let's discuss your project and bring your ideas to life with cutting-edge technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="tel:+1234567890"
                className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-3"
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
              <a 
                href="mailto:hello@example.com"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3"
              >
                <MessageSquare className="w-5 h-5" /> Email Us
              </a>
              <a 
                href="#"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3"
              >
                <Calendar className="w-5 h-5" /> Schedule Call
              </a>
            </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-4">
                <Briefcase className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">Project Consultation</div>
                  <div className="text-sm opacity-75">Free 30-minute call</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Award className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">Quality Guarantee</div>
                  <div className="text-sm opacity-75">100% satisfaction</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Clock className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">Quick Start</div>
                  <div className="text-sm opacity-75">Begin within 48 hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <TechnologyStacks />
    </div>
  );
}