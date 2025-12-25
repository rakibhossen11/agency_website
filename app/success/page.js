"use client";

import { motion } from "framer-motion";
import { 
  Quote, TrendingUp, Users, Target, Star, Award,
  BarChart, Clock, DollarSign, Zap, CheckCircle,
  ArrowUp, ArrowDown, ArrowRight, TrendingUp as TrendUp,
  Calendar, Globe, Smartphone, Database, Server,
  Cpu, Lock, GitBranch, MessageSquare, ExternalLink,
  Play, Download, ChevronRight, Filter, Search,
  Heart, Rocket, Shield, Cloud, Code,
  FileText, Video, Eye, Share2, BookOpen
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Success() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filters = [
    { id: "all", label: "All Projects", count: 15 },
    { id: "ecommerce", label: "E-commerce", count: 6 },
    { id: "saas", label: "SaaS", count: 4 },
    { id: "fintech", label: "FinTech", count: 3 },
    { id: "healthcare", label: "Healthcare", count: 2 },
    { id: "education", label: "Education", count: 4 },
  ];

  const achievements = [
    { value: "500+", label: "Projects Delivered", icon: <CheckCircle className="w-6 h-6" /> },
    { value: "98%", label: "Client Retention", icon: <Heart className="w-6 h-6" /> },
    { value: "$50M+", label: "Revenue Generated", icon: <DollarSign className="w-6 h-6" /> },
    { value: "45+", label: "Countries Served", icon: <Globe className="w-6 h-6" /> },
  ];

  const caseStudies = [
    {
      id: 1,
      company: "TechCorp",
      industry: "SaaS",
      project: "Enterprise CRM Platform",
      duration: "6 months",
      team: "8 members",
      budget: "$250,000",
      tags: ["React", "Node.js", "MongoDB", "AWS", "Microservices"],
      challenge: "TechCorp faced declining user engagement (65% drop) and a high churn rate of 40% monthly due to outdated UX, slow performance, and lack of mobile optimization. Their existing platform couldn't handle the growing user base of 50,000+ users.",
      solution: "We implemented a complete platform overhaul including: 1) Modern React-based frontend with real-time updates, 2) Microservices architecture for scalability, 3) Progressive Web App for mobile users, 4) AI-powered recommendation engine, 5) Comprehensive analytics dashboard.",
      results: "Within 3 months post-launch: user engagement increased by 300%, monthly churn reduced to 5%, and mobile usage grew by 250%. The platform now handles 200,000+ concurrent users with 99.9% uptime.",
      metrics: [
        { label: "User Engagement", value: "+300%", change: "up" },
        { label: "Monthly Churn", value: "-87.5%", change: "down" },
        { label: "Revenue Growth", value: "+180%", change: "up" },
        { label: "Mobile Traffic", value: "+250%", change: "up" },
        { label: "Page Load Speed", value: "-68%", change: "down" },
        { label: "CSAT Score", value: "4.9/5", change: "up" },
      ],
      technologies: [
        "React 18", "TypeScript", "Node.js 18", "MongoDB Atlas", "Redis",
        "AWS Lambda", "GraphQL", "Socket.io", "Jest", "Docker"
      ],
      color: "from-blue-500 to-cyan-500",
      videoUrl: "#",
      caseStudyUrl: "#",
      liveDemoUrl: "#",
      testimonial: {
        name: "Sarah Johnson",
        role: "CEO, TechCorp",
        content: "The platform transformation exceeded all expectations. Our user retention is now industry-leading.",
        avatar: "SJ"
      },
      awards: ["Best SaaS Platform 2023", "UX Design Award"]
    },
    {
      id: 2,
      company: "GlobalBrand",
      industry: "E-commerce",
      project: "Multi-vendor Marketplace",
      duration: "8 months",
      team: "12 members",
      budget: "$450,000",
      tags: ["Next.js", "Stripe", "PostgreSQL", "Redis", "Docker"],
      challenge: "GlobalBrand's mobile conversion rate was only 0.8% compared to desktop's 3.2%. The platform suffered from slow loading times (8+ seconds on 3G), poor UX, and lacked modern features like AR product viewing and one-click checkout.",
      solution: "We developed: 1) Mobile-first responsive design with PWA capabilities, 2) Advanced search with AI recommendations, 3) AR-powered product visualization, 4) Streamlined checkout with multiple payment options, 5) Real-time inventory management, 6) Vendor dashboard with analytics.",
      results: "Mobile conversions skyrocketed by 220% to reach 2.6% conversion rate. Average order value increased by 35%. Platform now processes 10,000+ daily orders with 99.99% reliability during peak seasons.",
      metrics: [
        { label: "Mobile Conversions", value: "+220%", change: "up" },
        { label: "Page Load Time", value: "-60%", change: "down" },
        { label: "Bounce Rate", value: "-45%", change: "down" },
        { label: "AOV Increase", value: "+35%", change: "up" },
        { label: "Vendor Growth", value: "+300", change: "up" },
        { label: "Revenue QoQ", value: "+150%", change: "up" },
      ],
      technologies: [
        "Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL", "Redis",
        "Stripe", "Cloudinary", "Three.js", "Cypress", "Kubernetes"
      ],
      color: "from-purple-500 to-pink-500",
      videoUrl: "#",
      caseStudyUrl: "#",
      liveDemoUrl: "#",
      testimonial: {
        name: "Michael Chen",
        role: "Director, GlobalBrand",
        content: "The marketplace transformation doubled our mobile revenue within 6 months.",
        avatar: "MC"
      },
      awards: ["E-commerce Excellence Award", "Mobile Innovation Prize"]
    },
    {
      id: 3,
      company: "InnovateCo",
      industry: "FinTech",
      project: "Digital Banking Platform",
      duration: "9 months",
      team: "15 members",
      budget: "$600,000",
      tags: ["React Native", "Python", "Django", "PostgreSQL", "AWS"],
      challenge: "Only 30% of users completed the complex 15-step onboarding process. The platform had poor security measures and couldn't scale to handle transaction volumes during peak hours, leading to 15% transaction failures.",
      solution: "We engineered: 1) Simplified 3-step onboarding with biometric verification, 2) Real-time fraud detection using ML algorithms, 3) Microservices architecture for scalability, 4) Instant payment processing system, 5) Comprehensive mobile banking apps, 6) Advanced analytics and reporting.",
      results: "Onboarding completion soared from 30% to 85%. Transaction success rate improved to 99.7%. Platform now handles $500M+ monthly transactions with military-grade security and compliance.",
      metrics: [
        { label: "Onboarding Rate", value: "+183%", change: "up" },
        { label: "Support Tickets", value: "-70%", change: "down" },
        { label: "NPS Score", value: "+40", change: "up" },
        { label: "Transaction Speed", value: "0.3s", change: "down" },
        { label: "Security Score", value: "A+", change: "up" },
        { label: "User Growth", value: "+200%", change: "up" },
      ],
      technologies: [
        "React Native", "Python", "Django", "PostgreSQL", "Redis",
        "AWS KMS", "Machine Learning", "WebSocket", "JWT", "OAuth 2.0"
      ],
      color: "from-green-500 to-emerald-500",
      videoUrl: "#",
      caseStudyUrl: "#",
      liveDemoUrl: "#",
      testimonial: {
        name: "Emma Davis",
        role: "Product Lead, InnovateCo",
        content: "The platform's security and performance transformed our banking operations completely.",
        avatar: "ED"
      },
      awards: ["FinTech Innovation Award", "Security Excellence Certification"]
    },
    {
      id: 4,
      company: "HealthCare+",
      industry: "Healthcare",
      project: "Telemedicine Platform",
      duration: "7 months",
      team: "10 members",
      budget: "$350,000",
      tags: ["Flutter", "Node.js", "MongoDB", "WebRTC", "HIPAA"],
      challenge: "Healthcare providers needed a secure, HIPAA-compliant platform for remote consultations with poor video quality and unreliable scheduling causing 40% no-show rates.",
      solution: "Built: 1) Cross-platform mobile apps with WebRTC video calls, 2) HIPAA-compliant data storage and encryption, 3) AI-powered symptom checker, 4) Automated appointment management, 5) Electronic health records integration, 6) Prescription management system.",
      results: "No-show rates reduced from 40% to 8%. Platform now serves 500+ healthcare providers and 50,000+ patients with 99.5% uptime and full HIPAA compliance certification.",
      metrics: [
        { label: "No-show Rate", value: "-80%", change: "down" },
        { label: "Patient Satisfaction", value: "4.8/5", change: "up" },
        { label: "Appointment Volume", value: "+400%", change: "up" },
        { label: "Video Call Quality", value: "HD+", change: "up" },
        { label: "Response Time", value: "<2s", change: "down" },
        { label: "Compliance Score", value: "100%", change: "up" },
      ],
      technologies: [
        "Flutter", "Node.js", "MongoDB", "WebRTC", "Firebase",
        "HIPAA Compliance", "Socket.io", "Redis", "Docker", "AWS"
      ],
      color: "from-red-500 to-orange-500",
      videoUrl: "#",
      caseStudyUrl: "#",
      liveDemoUrl: "#",
      testimonial: {
        name: "Dr. James Wilson",
        role: "Medical Director, HealthCare+",
        content: "The platform revolutionized how we deliver care remotely while maintaining highest security standards.",
        avatar: "JW"
      },
      awards: ["HealthTech Innovation Award", "Patient Safety Recognition"]
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      content: "Their team transformed our platform completely. The results speak for themselves - we achieved 300% growth in user engagement!",
      rating: 5,
      project: "Enterprise CRM Platform",
      duration: "Working together for 2 years",
      metrics: ["+300% Engagement", "-87.5% Churn", "+180% Revenue"]
    },
    {
      name: "Michael Chen",
      role: "Director, GlobalBrand",
      content: "Exceptional work. They understood our vision and delivered beyond expectations. Our mobile revenue doubled within 6 months!",
      rating: 5,
      project: "Multi-vendor Marketplace",
      duration: "8-month project",
      metrics: ["+220% Conversions", "-45% Bounce Rate", "+150% Revenue"]
    },
    {
      name: "Emma Davis",
      role: "Product Lead, InnovateCo",
      content: "Professional, creative, and results-driven. Best decision we made for our digital presence. Security and performance exceeded all benchmarks.",
      rating: 5,
      project: "Digital Banking Platform",
      duration: "Ongoing partnership",
      metrics: ["+183% Onboarding", "-70% Support", "A+ Security"]
    },
    {
      name: "Dr. James Wilson",
      role: "Medical Director, HealthCare+",
      content: "The telemedicine platform transformed patient care delivery. HIPAA compliance and reliability are impeccable.",
      rating: 5,
      project: "Telemedicine Platform",
      duration: "7-month project",
      metrics: ["-80% No-shows", "4.8/5 Satisfaction", "100% Compliance"]
    },
  ];

  const filteredCaseStudies = caseStudies.filter(study => {
    if (activeFilter === "all") return true;
    return study.industry.toLowerCase() === activeFilter;
  }).filter(study => {
    if (!searchTerm) return true;
    return study.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
           study.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
           study.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
  });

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
              Success <span className="text-blue-600">Portfolio</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto">
              Discover how we've transformed businesses with innovative digital solutions. 
              Each project tells a story of challenges overcome and remarkable results achieved.
            </p>
            
            {/* Achievements Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex flex-col md:flex-row gap-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-16"
            >
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center px-6">
                  <div className="text-blue-600 mb-3 flex justify-center">{achievement.icon}</div>
                  <div className="text-3xl font-bold text-gray-900">{achievement.value}</div>
                  <div className="text-gray-600">{achievement.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-8 px-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {filters.map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeFilter === filter.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>
            
            <div className="relative w-full md:w-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects, technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-80 pl-12 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Case Studies */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="text-blue-600">Case Studies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In-depth look at our most impactful projects and the results achieved
            </p>
          </div>
          
          <div className="space-y-24">
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
              >
                {/* Project Header */}
                <div className={`bg-gradient-to-r ${study.color} p-8 text-white`}>
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl font-bold">{study.company.charAt(0)}</div>
                        <div>
                          <h3 className="text-3xl font-bold">{study.company}</h3>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="px-3 py-1 bg-white/20 rounded-full text-sm">
                              {study.industry}
                            </span>
                            <span className="text-sm opacity-90">{study.project}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Project Stats */}
                      <div className="flex flex-wrap gap-6 mt-6">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 opacity-80" />
                          <span>{study.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-5 h-5 opacity-80" />
                          <span>{study.team}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-5 h-5 opacity-80" />
                          <span>{study.budget}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <button className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors flex items-center gap-2">
                        <Play className="w-4 h-4" /> Watch Video
                      </button>
                      <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Challenge & Solution */}
                    <div className="lg:col-span-2 space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-blue-50 p-6 rounded-2xl">
                          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Target className="w-5 h-5 text-blue-600" />
                            The Challenge
                          </h4>
                          <p className="text-gray-700 leading-relaxed">{study.challenge}</p>
                        </div>
                        
                        <div className="bg-green-50 p-6 rounded-2xl">
                          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Code className="w-5 h-5 text-green-600" />
                            Our Solution
                          </h4>
                          <p className="text-gray-700 leading-relaxed">{study.solution}</p>
                        </div>
                      </div>
                      
                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                          <Cpu className="w-5 h-5 text-purple-600" />
                          Technology Stack
                        </h4>
                        <div className="flex flex-wrap gap-3">
                          {study.technologies.map((tech, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Awards & Recognition */}
                      {study.awards && study.awards.length > 0 && (
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5 text-yellow-600" />
                            Awards & Recognition
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {study.awards.map((award, idx) => (
                              <span key={idx} className="px-4 py-2 bg-yellow-50 text-yellow-800 rounded-full font-medium border border-yellow-200">
                                {award}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Right Column: Metrics & Results */}
                    <div className="space-y-8">
                      {/* Key Results */}
                      <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white p-6 rounded-2xl">
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-yellow-400" />
                          Key Results
                        </h4>
                        <p className="text-lg mb-6 opacity-90">{study.results}</p>
                        
                        <div className="space-y-4">
                          {study.metrics.map((metric, idx) => (
                            <div key={idx} className="flex justify-between items-center">
                              <span className="opacity-90">{metric.label}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xl">{metric.value}</span>
                                {metric.change === 'up' ? (
                                  <ArrowUp className="w-4 h-4 text-green-400" />
                                ) : metric.change === 'down' ? (
                                  <ArrowDown className="w-4 h-4 text-red-400" />
                                ) : null}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Client Testimonial */}
                      <div className="bg-white border border-gray-200 p-6 rounded-2xl">
                        <Quote className="w-8 h-8 text-blue-600 mb-4 opacity-30" />
                        <p className="text-gray-700 italic mb-4">"{study.testimonial.content}"</p>
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${study.color} flex items-center justify-center text-white font-bold`}>
                            {study.testimonial.avatar}
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">{study.testimonial.name}</div>
                            <div className="text-sm text-gray-600">{study.testimonial.role}</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col gap-3">
                        <Link 
                          href={study.caseStudyUrl}
                          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-center flex items-center justify-center gap-2"
                        >
                          <FileText className="w-5 h-5" /> Full Case Study
                        </Link>
                        <div className="grid grid-cols-2 gap-3">
                          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:border-gray-400 transition-colors flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" /> PDF
                          </button>
                          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:border-gray-400 transition-colors flex items-center justify-center gap-2">
                            <Share2 className="w-4 h-4" /> Share
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* No Results Message */}
          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-20">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No projects found</h3>
              <p className="text-gray-600 mb-8">Try adjusting your filters or search terms</p>
              <button 
                onClick={() => {
                  setActiveFilter("all");
                  setSearchTerm("");
                }}
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Client Testimonials Carousel */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Client <span className="text-blue-600">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear directly from the businesses we've helped transform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                <Quote className="w-8 h-8 text-blue-600 mb-6 opacity-20" />
                
                <p className="text-gray-700 mb-8 italic">"{testimonial.content}"</p>
                
                <div className="mb-6">
                  <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600 mt-2">{testimonial.duration}</div>
                </div>
                
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-900 mb-2">Project:</div>
                  <div className="text-gray-700">{testimonial.project}</div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {testimonial.metrics.map((metric, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {metric}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Showcase */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl p-12 text-white">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Impact by Numbers</h2>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Quantifying the value we've delivered across all projects
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Average Revenue Increase", value: "165%", icon: <TrendUp className="w-8 h-8" /> },
                { label: "Performance Improvement", value: "75%", icon: <Zap className="w-8 h-8" /> },
                { label: "User Satisfaction", value: "4.8/5", icon: <Heart className="w-8 h-8" /> },
                { label: "Project Delivery on Time", value: "96%", icon: <CheckCircle className="w-8 h-8" /> },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-blue-300 mb-4 flex justify-center">{stat.icon}</div>
                  <div className="text-5xl font-bold mb-3">{stat.value}</div>
                  <div className="opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-12"
        >
          <Rocket className="w-16 h-16 mx-auto mb-8 opacity-80" />
          <h2 className="text-4xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-10 opacity-90">
            Join hundreds of satisfied clients who transformed their business with our expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
            >
              Start Your Project <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/portfolio" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-all"
            >
              View Full Portfolio
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4">
              <MessageSquare className="w-6 h-6 text-blue-300" />
              <div className="text-left">
                <div className="font-semibold">Free Consultation</div>
                <div className="text-sm opacity-75">30-minute strategy call</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Clock className="w-6 h-6 text-blue-300" />
              <div className="text-left">
                <div className="font-semibold">Quick Start</div>
                <div className="text-sm opacity-75">Begin within 48 hours</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <BookOpen className="w-6 h-6 text-blue-300" />
              <div className="text-left">
                <div className="font-semibold">Case Studies</div>
                <div className="text-sm opacity-75">Detailed project insights</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}