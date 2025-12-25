"use client";

import { motion } from "framer-motion";
import { 
  Mail, Phone, MapPin, Clock, MessageSquare,
  Send, CheckCircle, AlertCircle, User,
  Building, Globe, Calendar, HelpCircle,
  FileText, Video, Headphones, Share2,
  ArrowRight, ChevronRight, Star, Shield,
  Smartphone, Monitor, Code, Database,
  Facebook, Twitter, Linkedin, Instagram,
  Wifi, Users, Target, Zap, Cloud, DollarSign, Handshake,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: ""
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [activeFAQ, setActiveFAQ] = useState(null);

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

  // Contact Information
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      subtext: "Mon-Fri, 9AM-6PM EST",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: "hello@digitalagency.com",
      subtext: "Response within 24 hours",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Live Chat",
      details: "Start Conversation",
      subtext: "Available 24/7",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Office",
      details: "123 Tech Street, San Francisco",
      subtext: "By appointment only",
      color: "from-orange-500 to-red-500"
    },
  ];

  // Office Locations
  const officeLocations = [
    {
      city: "San Francisco",
      country: "USA",
      address: "123 Tech Street, San Francisco, CA 94107",
      phone: "+1 (415) 123-4567",
      email: "sf@digitalagency.com",
      hours: "Mon-Fri: 9AM-6PM PST",
      services: ["Web Development", "Mobile Apps", "UI/UX Design"],
      teamSize: "50+ Team Members"
    },
    {
      city: "New York",
      country: "USA",
      address: "456 Innovation Ave, New York, NY 10001",
      phone: "+1 (212) 987-6543",
      email: "ny@digitalagency.com",
      hours: "Mon-Fri: 9AM-6PM EST",
      services: ["Enterprise Solutions", "Digital Marketing", "E-commerce"],
      teamSize: "30+ Team Members"
    },
    {
      city: "London",
      country: "UK",
      address: "789 Digital Lane, London EC1A 1BB",
      phone: "+44 20 1234 5678",
      email: "london@digitalagency.com",
      hours: "Mon-Fri: 9AM-6PM GMT",
      services: ["SaaS Development", "FinTech", "Cloud Solutions"],
      teamSize: "40+ Team Members"
    },
  ];

  // Project Types
  const projectTypes = [
    { value: "web", label: "Website Development", icon: <Monitor className="w-5 h-5" /> },
    { value: "mobile", label: "Mobile Application", icon: <Smartphone className="w-5 h-5" /> },
    { value: "saas", label: "SaaS Platform", icon: <Cloud className="w-5 h-5" /> },
    { value: "ecommerce", label: "E-commerce Store", icon: <Globe className="w-5 h-5" /> },
    { value: "api", label: "API Development", icon: <Code className="w-5 h-5" /> },
    { value: "design", label: "UI/UX Design", icon: <Target className="w-5 h-5" /> },
    { value: "consultation", label: "Technical Consultation", icon: <Users className="w-5 h-5" /> },
    { value: "other", label: "Other Project", icon: <HelpCircle className="w-5 h-5" /> },
  ];

  // Budget Ranges
  const budgetRanges = [
    { value: "5k-15k", label: "$5,000 - $15,000" },
    { value: "15k-50k", label: "$15,000 - $50,000" },
    { value: "50k-100k", label: "$50,000 - $100,000" },
    { value: "100k-250k", label: "$100,000 - $250,000" },
    { value: "250k+", label: "$250,000+" },
  ];

  // Timeline Options
  const timelineOptions = [
    { value: "urgent", label: "Urgent (1-2 months)" },
    { value: "standard", label: "Standard (3-6 months)" },
    { value: "flexible", label: "Flexible (6+ months)" },
    { value: "planning", label: "Just Planning/Research" },
  ];

  // Support Channels
  const supportChannels = [
    {
      title: "General Inquiries",
      description: "Questions about our services and capabilities",
      icon: <HelpCircle className="w-8 h-8" />,
      response: "Within 24 hours",
      contact: "info@digitalagency.com"
    },
    {
      title: "Technical Support",
      description: "Help with existing projects and maintenance",
      icon: <Headphones className="w-8 h-8" />,
      response: "Within 4 hours",
      contact: "support@digitalagency.com"
    },
    {
      title: "Sales & Proposals",
      description: "New project inquiries and pricing",
      icon: <DollarSign className="w-8 h-8" />,
      response: "Within 2 hours",
      contact: "sales@digitalagency.com"
    },
    {
      title: "Partnerships",
      description: "Business development and partnerships",
      icon: <Handshake className="w-8 h-8" />,
      response: "Within 24 hours",
      contact: "partners@digitalagency.com"
    },
  ];

  // FAQs
  const faqs = [
    {
      question: "What's your typical project process?",
      answer: "We follow a 6-step process: Discovery & Planning → Design & Prototyping → Development → Testing → Deployment → Maintenance. Each phase includes regular client updates and feedback sessions."
    },
    {
      question: "How do you determine project pricing?",
      answer: "Pricing is based on project scope, complexity, timeline, and resources required. We provide detailed quotes after initial consultation. Most projects range from $15,000 to $250,000+."
    },
    {
      question: "What technologies do you specialize in?",
      answer: "We work with modern technologies including React, Next.js, Node.js, Python/Django, Laravel, Flutter, and cloud platforms like AWS, Azure, and Google Cloud."
    },
    {
      question: "Do you provide ongoing support?",
      answer: "Yes! We offer comprehensive maintenance plans including hosting, updates, security monitoring, and technical support. Most clients opt for our ongoing support packages."
    },
    {
      question: "What's your average project timeline?",
      answer: "Timelines vary by project complexity. Simple websites: 4-6 weeks. Complex applications: 3-6 months. Enterprise solutions: 6+ months. We provide detailed timelines in our proposals."
    },
    {
      question: "Do you work with international clients?",
      answer: "Absolutely! We work with clients worldwide across 45+ countries. We're experienced in remote collaboration across different time zones."
    },
  ];

  const socialMedia = [
    { platform: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, url: "#", handle: "@digitalagency" },
    { platform: "Twitter", icon: <Twitter className="w-5 h-5" />, url: "#", handle: "@digitalagency" },
    { platform: "Facebook", icon: <Facebook className="w-5 h-5" />, url: "#", handle: "/digitalagency" },
    { platform: "Instagram", icon: <Instagram className="w-5 h-5" />, url: "#", handle: "@digitalagency" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("Please fill in all required fields");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setFormError("Please enter a valid email address");
      return;
    }

    // Simulate form submission
    try {
      // In a real app, you would make an API call here
      console.log('Form submitted:', formData);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFormSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        timeline: "",
        message: ""
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormSubmitted(false);
      }, 5000);
      
    } catch (error) {
      setFormError("Something went wrong. Please try again.");
    }
  };

  const handleScheduleCall = () => {
    window.open('https://calendly.com/digitalagency/consultation', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
            >
              Let's <span className="text-blue-600">Build Together</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Ready to start your next project? Get in touch with our team for a free consultation.
            </p>
            
            {/* Quick Contact Info */}
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className={`mb-4 inline-flex p-3 rounded-xl bg-gradient-to-r ${info.color} text-white`}>
                    {info.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                  <div className="text-lg font-semibold text-gray-900 mb-1">{info.details}</div>
                  <div className="text-sm text-gray-600">{info.subtext}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-3xl shadow-xl p-8 border border-gray-200"
              >
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Start Your <span className="text-blue-600">Project</span>
                  </h2>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you within 24 hours with a detailed proposal.
                  </p>
                </div>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="inline-flex p-4 bg-green-100 rounded-full mb-6">
                      <CheckCircle className="w-16 h-16 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                    <p className="text-gray-600 mb-8">
                      Thank you for contacting us. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {formError && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <p className="text-red-600">{formError}</p>
                      </div>
                    )}

                    {/* Personal Information */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        Your Information
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="John Smith"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="john@example.com"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="TechCorp Inc."
                          />
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-purple-600" />
                        Project Details
                      </h3>
                      
                      {/* Project Type */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Project Type *
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {projectTypes.map((type) => (
                            <button
                              key={type.value}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, projectType: type.value }))}
                              className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                                formData.projectType === type.value
                                  ? 'border-blue-500 bg-blue-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className={`${formData.projectType === type.value ? 'text-blue-600' : 'text-gray-500'}`}>
                                {type.icon}
                              </div>
                              <span className={`text-sm font-medium ${
                                formData.projectType === type.value ? 'text-blue-700' : 'text-gray-700'
                              }`}>
                                {type.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Budget & Timeline */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Estimated Budget
                          </label>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select budget range</option>
                            {budgetRanges.map((range) => (
                              <option key={range.value} value={range.value}>
                                {range.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Project Timeline
                          </label>
                          <select
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select timeline</option>
                            {timelineOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Description *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                        required
                      />
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Attach Files (Optional)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                        <div className="text-gray-400 mb-2">
                          <FileText className="w-12 h-12 mx-auto" />
                        </div>
                        <p className="text-gray-600 mb-1">Drag & drop files here or click to browse</p>
                        <p className="text-sm text-gray-500">Maximum file size: 10MB</p>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-3"
                      >
                        <Send className="w-5 h-5" />
                        Send Message
                        <ArrowRight className="w-5 h-5" />
                      </button>
                      <p className="text-sm text-gray-500 mt-4 text-center">
                        By submitting, you agree to our Privacy Policy and Terms of Service.
                      </p>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>

            {/* Sidebar Information */}
            <div className="space-y-8">
              {/* Schedule Call Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-3xl p-8"
              >
                <Calendar className="w-12 h-12 mb-6 opacity-80" />
                <h3 className="text-2xl font-bold mb-4">Schedule a Free Call</h3>
                <p className="opacity-90 mb-6">
                  Book a 30-minute consultation with our experts to discuss your project in detail.
                </p>
                <button
                  onClick={handleScheduleCall}
                  className="w-full bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Now
                </button>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">No obligation</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">Free expert advice</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">Project roadmap included</span>
                  </div>
                </div>
              </motion.div>

              {/* Support Channels */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Support Channels</h3>
                <div className="space-y-6">
                  {supportChannels.map((channel, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="text-blue-600">{channel.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-900">{channel.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{channel.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-blue-600 font-medium">{channel.contact}</span>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-600">Response: {channel.response}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Connect With Us</h3>
                <div className="space-y-4">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-gray-600 group-hover:text-blue-600">
                          {social.icon}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{social.platform}</div>
                          <div className="text-sm text-gray-600">{social.handle}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our <span className="text-blue-600">Offices</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Global presence with teams across multiple time zones
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {officeLocations.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{office.city}</h3>
                      <div className="text-gray-600">{office.country}</div>
                    </div>
                    <div className="text-3xl">
                      {office.city === "San Francisco" && "🌉"}
                      {office.city === "New York" && "🗽"}
                      {office.city === "London" && "🇬🇧"}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.hours}</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-3">Services Offered</h4>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {office.services.map((service, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          {service}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700">{office.teamSize}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about working with us
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
              >
                <button
                  onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                  className="w-full p-8 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-blue-600">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{faq.question}</h3>
                  </div>
                  <div className={`transform transition-transform ${
                    activeFAQ === index ? 'rotate-180' : ''
                  }`}>
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  </div>
                </button>
                
                {activeFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-8 pb-8"
                  >
                    <div className="pl-10 border-l-2 border-blue-500">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Zap className="w-16 h-16 mx-auto mb-8 opacity-80" />
          <h2 className="text-4xl font-bold mb-6">Let's Start Your Project Today</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Join 500+ successful businesses that trusted us with their digital transformation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleScheduleCall}
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Schedule Free Call
            </button>
            <a
              href="tel:+15551234567"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
          
          <div className="mt-12 pt-12 border-t border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-4">
                <Shield className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">NDA Ready</div>
                  <div className="text-sm opacity-75">Confidentiality guaranteed</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Star className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">5-Star Service</div>
                  <div className="text-sm opacity-75">98% client satisfaction</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Clock className="w-6 h-6 text-blue-300" />
                <div className="text-left">
                  <div className="font-semibold">Quick Response</div>
                  <div className="text-sm opacity-75">Reply within 24 hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}