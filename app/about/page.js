"use client";

import { motion } from "framer-motion";
import { 
  Award, Globe, Target, Users, Heart, Rocket,
  Code, Briefcase, Building, ShoppingCart, Cloud,
  Database, Server, Cpu, Zap, Laptop, Smartphone,
  CheckCircle, ArrowRight, Calendar, TrendingUp,
  BarChart, Shield, Lock, GitBranch, Terminal,
  Palette, Smartphone as PhoneIcon, Monitor,
  FileCode, Layers, Wrench, Cog, Brain,
  Quote, Star, Trophy, Handshake, Factory,
  GraduationCap, Stethoscope, ShoppingBag,
  MessageSquare, Linkedin, Twitter, Github,
  Medal, Certificate, BadgeCheck, Ribbon,
  ChevronLeft, ChevronRight
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function About() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);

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

  const stats = [
    { value: "500+", label: "Projects Completed", icon: <Briefcase className="w-6 h-6" /> },
    { value: "98%", label: "Client Satisfaction", icon: <Heart className="w-6 h-6" /> },
    { value: "150+", label: "Team Members", icon: <Users className="w-6 h-6" /> },
    { value: "12+", label: "Years Experience", icon: <Calendar className="w-6 h-6" /> },
  ];

  const values = [
    { 
      icon: <Target className="w-8 h-8" />, 
      title: "Excellence", 
      desc: "We strive for perfection in every project",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: <Heart className="w-8 h-8" />, 
      title: "Passion", 
      desc: "We love what we do and it shows",
      color: "from-red-500 to-pink-500"
    },
    { 
      icon: <Users className="w-8 h-8" />, 
      title: "Collaboration", 
      desc: "Your success is our success",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: <Brain className="w-8 h-8" />, 
      title: "Innovation", 
      desc: "Always pushing boundaries",
      color: "from-purple-500 to-indigo-500"
    },
  ];

  // Team Members
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "CTO & Lead Architect",
      expertise: "MERN Stack, Microservices",
      experience: "10+ years",
      imageColor: "from-blue-500 to-cyan-500",
      socials: { linkedin: "#", twitter: "#", github: "#" }
    },
    {
      name: "Sarah Johnson",
      role: "Head of Design",
      expertise: "UI/UX, Product Design",
      experience: "8+ years",
      imageColor: "from-purple-500 to-pink-500",
      socials: { linkedin: "#", twitter: "#", behance: "#" }
    },
    {
      name: "David Kim",
      role: "Senior Backend Engineer",
      expertise: "Python, Django, DevOps",
      experience: "9+ years",
      imageColor: "from-green-500 to-emerald-500",
      socials: { linkedin: "#", twitter: "#", github: "#" }
    },
    {
      name: "Maria Garcia",
      role: "Mobile Lead",
      expertise: "React Native, Flutter",
      experience: "7+ years",
      imageColor: "from-orange-500 to-red-500",
      socials: { linkedin: "#", twitter: "#", github: "#" }
    },
    {
      name: "James Wilson",
      role: "Project Manager",
      expertise: "Agile, Scrum, Client Relations",
      experience: "11+ years",
      imageColor: "from-indigo-500 to-blue-500",
      socials: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Emma Davis",
      role: "Quality Assurance Lead",
      expertise: "Testing Automation, CI/CD",
      experience: "6+ years",
      imageColor: "from-teal-500 to-cyan-500",
      socials: { linkedin: "#", twitter: "#" }
    },
  ];

  // Client Testimonials
  const testimonials = [
    {
      name: "Michael Rodriguez",
      company: "TechCorp Inc.",
      role: "CEO",
      content: "Their team transformed our e-commerce platform completely. The results speak for themselves - 300% increase in mobile conversions!",
      rating: 5,
      project: "E-commerce Redesign"
    },
    {
      name: "Jennifer Lee",
      company: "HealthCare Solutions",
      role: "CTO",
      content: "Exceptional work on our SaaS platform. They understood our vision and delivered beyond expectations. Highly recommended!",
      rating: 5,
      project: "SaaS Healthcare Platform"
    },
    {
      name: "Robert Chen",
      company: "Global Finance Ltd.",
      role: "Head of Digital",
      content: "Professional, creative, and results-driven. Best decision we made for our digital transformation journey.",
      rating: 5,
      project: "Financial Management System"
    },
    {
      name: "Sophia Martinez",
      company: "EduTech Innovations",
      role: "Product Director",
      content: "The build management software they created streamlined our entire workflow. Team productivity increased by 45%!",
      rating: 5,
      project: "Project Management Platform"
    },
  ];

  // Awards & Recognition
  const awards = [
    {
      title: "Best Tech Agency 2023",
      issuer: "Tech Awards Global",
      year: "2023",
      icon: <Trophy className="w-8 h-8" />,
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Excellence in Innovation",
      issuer: "Digital Innovation Council",
      year: "2022",
      icon: <Medal className="w-8 h-8" />,
      color: "from-blue-500 to-indigo-500"
    },
    {
      title: "Top Development Partner",
      issuer: "Clutch.co",
      year: "2023",
      icon: <Award className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "AWS Advanced Partner",
      issuer: "Amazon Web Services",
      year: "2023",
      icon: <BadgeCheck className="w-8 h-8" />,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "ISO 27001 Certified",
      issuer: "International Standards Org",
      year: "2023",
      icon: <Shield className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "React Partner Network",
      issuer: "Meta (Facebook)",
      year: "2022",
      icon: <Ribbon className="w-8 h-8" />,
      color: "from-cyan-500 to-blue-500"
    },
  ];

  // Technology Partnerships
  const partnerships = [
    { name: "AWS", logo: "☁️", description: "Advanced Technology Partner" },
    { name: "Google Cloud", logo: "G", description: "Cloud Platform Partner" },
    { name: "Microsoft", logo: "M", description: "Azure Gold Partner" },
    { name: "MongoDB", logo: "🍃", description: "MongoDB Atlas Partner" },
    { name: "Stripe", logo: "💳", description: "Payment Solutions Partner" },
    { name: "Shopify", logo: "🛍️", description: "Commerce Solutions Partner" },
    { name: "Vercel", logo: "▲", description: "Deployment Partner" },
    { name: "GitHub", logo: "🐙", description: "GitHub Actions Partner" },
  ];

  // Industry Focus Areas
  const industries = [
    {
      name: "Healthcare",
      icon: <Stethoscope className="w-10 h-10" />,
      description: "HIPAA compliant solutions, telemedicine platforms, medical record systems",
      projects: 45,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "FinTech",
      // icon: <Bank className="w-10 h-10" />,
      description: "Payment gateways, banking apps, financial analytics platforms",
      projects: 65,
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "E-commerce",
      icon: <ShoppingBag className="w-10 h-10" />,
      description: "Online stores, marketplace platforms, inventory management systems",
      projects: 120,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Education",
      icon: <GraduationCap className="w-10 h-10" />,
      description: "LMS platforms, e-learning apps, student management systems",
      projects: 55,
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Manufacturing",
      icon: <Factory className="w-10 h-10" />,
      description: "ERP systems, supply chain management, IoT solutions",
      projects: 35,
      color: "from-indigo-500 to-blue-500"
    },
  ];

  // Experience Areas (from previous code)
  const experienceAreas = [
    {
      title: "Build Management Software",
      description: "End-to-end project management and collaboration platforms",
      icon: <Layers className="w-10 h-10" />,
      color: "from-blue-500 to-cyan-500",
      projects: 75,
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "AWS"],
      features: [
        "Real-time collaboration",
        "Task tracking & automation",
        "Resource management",
        "Progress analytics",
        "Team communication"
      ],
      caseStudy: {
        title: "ProjectFlow Pro",
        description: "Enterprise project management used by 500+ teams",
        results: "Increased team productivity by 45%"
      }
    },
    {
      title: "eCommerce Solutions",
      description: "Scalable online stores and marketplace platforms",
      icon: <ShoppingCart className="w-10 h-10" />,
      color: "from-green-500 to-emerald-500",
      projects: 120,
      technologies: ["Next.js", "Stripe", "MongoDB", "Redis", "Docker"],
      features: [
        "Multi-vendor marketplaces",
        "Payment integration",
        "Inventory management",
        "Order tracking",
        "Customer analytics"
      ],
      caseStudy: {
        title: "ShopEase Platform",
        description: "Multi-vendor marketplace with 10,000+ products",
        results: "Processed $5M+ in transactions"
      }
    },
    {
      title: "SaaS Applications",
      description: "Cloud-based software solutions for businesses",
      icon: <Cloud className="w-10 h-10" />,
      color: "from-purple-500 to-pink-500",
      projects: 90,
      technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Kubernetes"],
      features: [
        "Subscription management",
        "Multi-tenant architecture",
        "API integrations",
        "Data security",
        "Scalable infrastructure"
      ],
      caseStudy: {
        title: "SalesBoost CRM",
        description: "Customer relationship management for SMEs",
        results: "Helped clients increase sales by 60%"
      }
    },
    {
      title: "MERN Stack Development",
      description: "Full-stack JavaScript applications",
      icon: <Code className="w-10 h-10" />,
      color: "from-orange-500 to-red-500",
      projects: 200,
      technologies: ["MongoDB", "Express", "React", "Node.js", "Redux"],
      features: [
        "Real-time applications",
        "SPA & PWA development",
        "REST & GraphQL APIs",
        "Authentication systems",
        "Performance optimization"
      ],
      caseStudy: {
        title: "TaskMaster Pro",
        description: "Collaborative task management application",
        results: "Used by 25,000+ daily active users"
      }
    },
    {
      title: "Website Programs",
      description: "Custom websites and web applications",
      icon: <Monitor className="w-10 h-10" />,
      color: "from-indigo-500 to-blue-500",
      projects: 150,
      technologies: ["Next.js", "Tailwind CSS", "WordPress", "Headless CMS", "GraphQL"],
      features: [
        "Responsive design",
        "SEO optimization",
        "Content management",
        "Performance tuning",
        "Accessibility compliance"
      ],
      caseStudy: {
        title: "Portfolio Showcase",
        description: "High-performance portfolio websites",
        results: "Improved page speed scores by 85%"
      }
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile solutions",
      icon: <PhoneIcon className="w-10 h-10" />,
      color: "from-teal-500 to-cyan-500",
      projects: 80,
      technologies: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
      features: [
        "Native performance",
        "Push notifications",
        "Offline functionality",
        "App store deployment",
        "Cross-platform development"
      ],
      caseStudy: {
        title: "HealthTrack Mobile",
        description: "Fitness tracking application",
        results: "100,000+ downloads across platforms"
      }
    },
  ];

  const techStack = {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
    backend: ["Node.js", "Python", "Django", "Laravel", "Express.js", "FastAPI"],
    databases: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"],
    devops: ["Docker", "Kubernetes", "AWS", "CI/CD", "Nginx", "Linux"],
    mobile: ["React Native", "Flutter", "Swift", "Kotlin", "Xamarin"]
  };

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "Understanding requirements and creating project roadmap",
      icon: <Target className="w-6 h-6" />
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Creating wireframes, mockups, and interactive prototypes",
      icon: <Palette className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Development",
      description: "Writing clean, maintainable code with best practices",
      icon: <Code className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Testing & QA",
      description: "Comprehensive testing for quality assurance",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      step: "05",
      title: "Deployment",
      description: "Seamless deployment and launch",
      icon: <Rocket className="w-6 h-6" />
    },
    {
      step: "06",
      title: "Maintenance & Support",
      description: "Ongoing support and continuous improvement",
      icon: <Wrench className="w-6 h-6" />
    },
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              We Build <span className="text-blue-600">Digital Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10">
              A team of passionate developers, designers, and strategists crafting exceptional digital experiences for businesses worldwide.
            </p>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="text-blue-600 mb-3 flex justify-center">{stat.icon}</div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-blue-600">Journey</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded in 2012, we started as a small team of passionate developers with a vision to create digital solutions that make a difference. Over the years, we've grown into a full-service digital agency with expertise across multiple technologies and industries.
                </p>
                <p>
                  Our journey has been marked by continuous learning, adapting to new technologies, and delivering value to our clients. From simple websites to complex enterprise applications, we've been at the forefront of digital innovation.
                </p>
                <p>
                  Today, we're proud to have worked with startups, SMEs, and Fortune 500 companies, helping them transform their digital presence and achieve their business goals.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl"></div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl"></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-r ${value.color} text-white`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 mb-6">{value.desc}</p>
                <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our <span className="text-blue-600">Leadership</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to delivering exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all"
              >
                <div className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${member.imageColor} flex items-center justify-center text-white text-2xl font-bold`}>
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{member.name}</h3>
                      <div className="text-blue-600 font-semibold mb-2">{member.role}</div>
                      <div className="text-sm text-gray-600">{member.experience} experience</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-semibold text-gray-900 mb-2">Expertise:</div>
                    <div className="text-gray-700">{member.expertise}</div>
                  </div>
                  
                  <div className="flex gap-3">
                    <a href={member.socials.linkedin} className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href={member.socials.twitter} className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                    {member.socials.github && (
                      <a href={member.socials.github} className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/team" 
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700"
            >
              View Full Team <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our <span className="text-blue-600">Clients Say</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by industry leaders and innovative startups
            </p>
          </div>
          
          <div className="relative">
            <div className="max-w-4xl mx-auto">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
              >
                <Quote className="w-12 h-12 text-blue-600 mb-8 opacity-30" />
                
                <div className="flex items-center mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                <p className="text-2xl text-gray-800 mb-10 italic">
                  "{testimonials[activeTestimonial].content}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-gray-900">{testimonials[activeTestimonial].name}</div>
                    <div className="text-gray-600">{testimonials[activeTestimonial].role} • {testimonials[activeTestimonial].company}</div>
                    <div className="text-sm text-blue-600 mt-2">{testimonials[activeTestimonial].project}</div>
                  </div>
                  <div className="hidden md:flex items-center gap-4">
                    <button
                      onClick={prevTestimonial}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
              
              <div className="flex justify-center gap-2 mt-8 md:hidden">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/testimonials" 
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700"
            >
              Read More Testimonials <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Trophy className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
            <h2 className="text-4xl font-bold mb-4">Awards & Recognition</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Recognized for excellence in technology and innovation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-r ${award.color}`}>
                  {award.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{award.title}</h3>
                <div className="opacity-80 mb-2">{award.issuer}</div>
                <div className="text-blue-300 font-semibold">{award.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Focus */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry <span className="text-blue-600">Expertise</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Deep understanding of industry-specific challenges and solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveIndustry(index)}
                className={`cursor-pointer bg-white rounded-2xl shadow-lg p-6 border-2 transition-all ${
                  activeIndustry === index 
                    ? 'border-blue-500 shadow-xl' 
                    : 'border-transparent hover:border-gray-200'
                }`}
              >
                <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-r ${industry.color} text-white`}>
                  {industry.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{industry.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{industry.description}</p>
                <div className="text-2xl font-bold text-blue-600">{industry.projects}+ Projects</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Partnerships */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Handshake className="w-16 h-16 mx-auto mb-6 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technology <span className="text-blue-600">Partnerships</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic partnerships with leading technology providers
            </p>
          </div>
          
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {partnerships.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg flex flex-col items-center justify-center hover:shadow-xl transition-all"
              >
                <div className="text-3xl mb-3">{partner.logo}</div>
                <div className="font-bold text-gray-900 text-center mb-2">{partner.name}</div>
                <div className="text-xs text-gray-600 text-center">{partner.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing sections continue from previous code... */}
      {/* Our Expertise, Technology Stack, Development Process sections remain the same */}

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-12"
        >
          <Rocket className="w-16 h-16 mx-auto mb-8 opacity-80" />
          <h2 className="text-4xl font-bold mb-6">Ready to Build Together?</h2>
          <p className="text-xl mb-10 opacity-90">
            Let's combine our expertise with your vision to create something extraordinary.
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
              View Our Work
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}


// "use client";

// import { motion } from "framer-motion";
// import { 
//   Award, Globe, Target, Users, Heart, Rocket,
//   Code, Briefcase, Building, ShoppingCart, Cloud,
//   Database, Server, Cpu, Zap, Laptop, Smartphone,
//   CheckCircle, ArrowRight, Calendar, TrendingUp,
//   BarChart, Shield, Lock, GitBranch, Terminal,
//   Palette, Smartphone as PhoneIcon, Monitor,
//   FileCode, Layers, Wrench, Cog, Brain
// } from "lucide-react";
// import Link from "next/link";

// export default function About() {
//   const fadeInUp = {
//     initial: { opacity: 0, y: 20 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 0.6 }
//   };

//   const staggerContainer = {
//     animate: {
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   const stats = [
//     { value: "500+", label: "Projects Completed", icon: <Briefcase className="w-6 h-6" /> },
//     { value: "98%", label: "Client Satisfaction", icon: <Heart className="w-6 h-6" /> },
//     { value: "150+", label: "Team Members", icon: <Users className="w-6 h-6" /> },
//     { value: "12+", label: "Years Experience", icon: <Calendar className="w-6 h-6" /> },
//   ];

//   const values = [
//     { 
//       icon: <Target className="w-8 h-8" />, 
//       title: "Excellence", 
//       desc: "We strive for perfection in every project",
//       color: "from-blue-500 to-cyan-500"
//     },
//     { 
//       icon: <Heart className="w-8 h-8" />, 
//       title: "Passion", 
//       desc: "We love what we do and it shows",
//       color: "from-red-500 to-pink-500"
//     },
//     { 
//       icon: <Users className="w-8 h-8" />, 
//       title: "Collaboration", 
//       desc: "Your success is our success",
//       color: "from-green-500 to-emerald-500"
//     },
//     { 
//       icon: <Brain className="w-8 h-8" />, 
//       title: "Innovation", 
//       desc: "Always pushing boundaries",
//       color: "from-purple-500 to-indigo-500"
//     },
//   ];

//   // Experience Areas
//   const experienceAreas = [
//     {
//       title: "Build Management Software",
//       description: "End-to-end project management and collaboration platforms",
//       icon: <Layers className="w-10 h-10" />,
//       color: "from-blue-500 to-cyan-500",
//       projects: 75,
//       technologies: ["React", "Node.js", "MongoDB", "Socket.io", "AWS"],
//       features: [
//         "Real-time collaboration",
//         "Task tracking & automation",
//         "Resource management",
//         "Progress analytics",
//         "Team communication"
//       ],
//       caseStudy: {
//         title: "ProjectFlow Pro",
//         description: "Enterprise project management used by 500+ teams",
//         results: "Increased team productivity by 45%"
//       }
//     },
//     {
//       title: "eCommerce Solutions",
//       description: "Scalable online stores and marketplace platforms",
//       icon: <ShoppingCart className="w-10 h-10" />,
//       color: "from-green-500 to-emerald-500",
//       projects: 120,
//       technologies: ["Next.js", "Stripe", "MongoDB", "Redis", "Docker"],
//       features: [
//         "Multi-vendor marketplaces",
//         "Payment integration",
//         "Inventory management",
//         "Order tracking",
//         "Customer analytics"
//       ],
//       caseStudy: {
//         title: "ShopEase Platform",
//         description: "Multi-vendor marketplace with 10,000+ products",
//         results: "Processed $5M+ in transactions"
//       }
//     },
//     {
//       title: "SaaS Applications",
//       description: "Cloud-based software solutions for businesses",
//       icon: <Cloud className="w-10 h-10" />,
//       color: "from-purple-500 to-pink-500",
//       projects: 90,
//       technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Kubernetes"],
//       features: [
//         "Subscription management",
//         "Multi-tenant architecture",
//         "API integrations",
//         "Data security",
//         "Scalable infrastructure"
//       ],
//       caseStudy: {
//         title: "SalesBoost CRM",
//         description: "Customer relationship management for SMEs",
//         results: "Helped clients increase sales by 60%"
//       }
//     },
//     {
//       title: "MERN Stack Development",
//       description: "Full-stack JavaScript applications",
//       icon: <Code className="w-10 h-10" />,
//       color: "from-orange-500 to-red-500",
//       projects: 200,
//       technologies: ["MongoDB", "Express", "React", "Node.js", "Redux"],
//       features: [
//         "Real-time applications",
//         "SPA & PWA development",
//         "REST & GraphQL APIs",
//         "Authentication systems",
//         "Performance optimization"
//       ],
//       caseStudy: {
//         title: "TaskMaster Pro",
//         description: "Collaborative task management application",
//         results: "Used by 25,000+ daily active users"
//       }
//     },
//     {
//       title: "Website Programs",
//       description: "Custom websites and web applications",
//       icon: <Monitor className="w-10 h-10" />,
//       color: "from-indigo-500 to-blue-500",
//       projects: 150,
//       technologies: ["Next.js", "Tailwind CSS", "WordPress", "Headless CMS", "GraphQL"],
//       features: [
//         "Responsive design",
//         "SEO optimization",
//         "Content management",
//         "Performance tuning",
//         "Accessibility compliance"
//       ],
//       caseStudy: {
//         title: "Portfolio Showcase",
//         description: "High-performance portfolio websites",
//         results: "Improved page speed scores by 85%"
//       }
//     },
//     {
//       title: "Mobile Applications",
//       description: "Native and cross-platform mobile solutions",
//       icon: <PhoneIcon className="w-10 h-10" />,
//       color: "from-teal-500 to-cyan-500",
//       projects: 80,
//       technologies: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
//       features: [
//         "Native performance",
//         "Push notifications",
//         "Offline functionality",
//         "App store deployment",
//         "Cross-platform development"
//       ],
//       caseStudy: {
//         title: "HealthTrack Mobile",
//         description: "Fitness tracking application",
//         results: "100,000+ downloads across platforms"
//       }
//     },
//   ];

//   // Technology Stack
//   const techStack = {
//     frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
//     backend: ["Node.js", "Python", "Django", "Laravel", "Express.js", "FastAPI"],
//     databases: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"],
//     devops: ["Docker", "Kubernetes", "AWS", "CI/CD", "Nginx", "Linux"],
//     mobile: ["React Native", "Flutter", "Swift", "Kotlin", "Xamarin"]
//   };

//   // Development Process
//   const processSteps = [
//     {
//       step: "01",
//       title: "Discovery & Planning",
//       description: "Understanding requirements and creating project roadmap",
//       icon: <Target className="w-6 h-6" />
//     },
//     {
//       step: "02",
//       title: "Design & Prototyping",
//       description: "Creating wireframes, mockups, and interactive prototypes",
//       icon: <Palette className="w-6 h-6" />
//     },
//     {
//       step: "03",
//       title: "Development",
//       description: "Writing clean, maintainable code with best practices",
//       icon: <Code className="w-6 h-6" />
//     },
//     {
//       step: "04",
//       title: "Testing & QA",
//       description: "Comprehensive testing for quality assurance",
//       icon: <CheckCircle className="w-6 h-6" />
//     },
//     {
//       step: "05",
//       title: "Deployment",
//       description: "Seamless deployment and launch",
//       icon: <Rocket className="w-6 h-6" />
//     },
//     {
//       step: "06",
//       title: "Maintenance & Support",
//       description: "Ongoing support and continuous improvement",
//       icon: <Wrench className="w-6 h-6" />
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
//         <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
//         <div className="relative max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-center"
//           >
//             <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
//               We Build <span className="text-blue-600">Digital Excellence</span>
//             </h1>
//             <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10">
//               A team of passionate developers, designers, and strategists crafting exceptional digital experiences for businesses worldwide.
//             </p>
            
//             <motion.div 
//               variants={staggerContainer}
//               initial="initial"
//               animate="animate"
//               className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
//             >
//               {stats.map((stat, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeInUp}
//                   className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100"
//                 >
//                   <div className="text-blue-600 mb-3 flex justify-center">{stat.icon}</div>
//                   <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
//                   <div className="text-gray-600 font-medium">{stat.label}</div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Our Story */}
//       <section className="py-20 px-4">
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="grid lg:grid-cols-2 gap-12 items-center"
//           >
//             <div>
//               <h2 className="text-4xl font-bold text-gray-900 mb-6">
//                 Our <span className="text-blue-600">Journey</span>
//               </h2>
//               <div className="space-y-4 text-lg text-gray-600">
//                 <p>
//                   Founded in 2012, we started as a small team of passionate developers with a vision to create digital solutions that make a difference. Over the years, we've grown into a full-service digital agency with expertise across multiple technologies and industries.
//                 </p>
//                 <p>
//                   Our journey has been marked by continuous learning, adapting to new technologies, and delivering value to our clients. From simple websites to complex enterprise applications, we've been at the forefront of digital innovation.
//                 </p>
//                 <p>
//                   Today, we're proud to have worked with startups, SMEs, and Fortune 500 companies, helping them transform their digital presence and achieve their business goals.
//                 </p>
//               </div>
//             </div>
            
//             <div className="relative">
//               <motion.div
//                 animate={{ 
//                   y: [0, -15, 0],
//                 }}
//                 transition={{ 
//                   duration: 3,
//                   repeat: Infinity,
//                   ease: "easeInOut"
//                 }}
//                 className="relative"
//               >
//                 <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl"></div>
//                 <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-green-400 to-teal-500 rounded-3xl"></div>
//                 <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl"></div>
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Core Values */}
//       <section className="py-20 px-4 bg-gray-50">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               The principles that guide everything we do
//             </p>
//           </div>
          
//           <motion.div 
//             variants={staggerContainer}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
//           >
//             {values.map((value, index) => (
//               <motion.div
//                 key={index}
//                 variants={fadeInUp}
//                 whileHover={{ y: -10, scale: 1.02 }}
//                 className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
//               >
//                 <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-r ${value.color} text-white`}>
//                   {value.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
//                 <p className="text-gray-600 mb-6">{value.desc}</p>
//                 <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"></div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Our Expertise */}
//       <section className="py-20 px-4">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">Our <span className="text-blue-600">Expertise</span></h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Comprehensive experience across modern digital solutions
//             </p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {experienceAreas.map((area, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: Math.floor(index/3) * 0.2 + (index%3) * 0.1 }}
//                 viewport={{ once: true }}
//                 whileHover={{ y: -10 }}
//                 className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all"
//               >
//                 <div className={`h-2 bg-gradient-to-r ${area.color}`}></div>
//                 <div className="p-8">
//                   <div className="flex items-start justify-between mb-6">
//                     <div className={`p-4 rounded-xl bg-gradient-to-r ${area.color} text-white`}>
//                       {area.icon}
//                     </div>
//                     <div className="text-right">
//                       <div className="text-3xl font-bold text-gray-900">{area.projects}+</div>
//                       <div className="text-sm text-gray-600">Projects</div>
//                     </div>
//                   </div>
                  
//                   <h3 className="text-2xl font-bold text-gray-900 mb-3">{area.title}</h3>
//                   <p className="text-gray-600 mb-6">{area.description}</p>
                  
//                   <div className="mb-6">
//                     <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
//                     <div className="space-y-2">
//                       {area.features.map((feature, idx) => (
//                         <div key={idx} className="flex items-center gap-2">
//                           <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
//                           <span className="text-sm text-gray-700">{feature}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <div className="flex flex-wrap gap-2 mb-6">
//                     {area.technologies.map((tech, idx) => (
//                       <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
                  
//                   <div className="p-4 bg-gray-50 rounded-xl">
//                     <div className="text-sm font-semibold text-gray-900 mb-1">Case Study:</div>
//                     <div className="text-sm text-gray-600">{area.caseStudy.description}</div>
//                     <div className="text-xs text-blue-600 mt-2">→ {area.caseStudy.results}</div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Technology Stack */}
//       <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold mb-4">Our Technology Stack</h2>
//             <p className="text-xl opacity-90 max-w-3xl mx-auto">
//               We work with the latest technologies to deliver cutting-edge solutions
//             </p>
//           </div>
          
//           <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
//             {Object.entries(techStack).map(([category, technologies], index) => (
//               <motion.div
//                 key={category}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
//               >
//                 <h3 className="text-xl font-bold mb-4 capitalize">{category}</h3>
//                 <div className="space-y-3">
//                   {technologies.map((tech, idx) => (
//                     <div key={idx} className="flex items-center gap-3">
//                       <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
//                       <span className="text-sm opacity-90">{tech}</span>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Development Process */}
//       <section className="py-20 px-4">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Development Process</h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               A structured approach ensuring quality, transparency, and success
//             </p>
//           </div>
          
//           <div className="relative">
//             {/* Timeline line */}
//             <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 hidden lg:block"></div>
            
//             <div className="space-y-12 lg:space-y-0">
//               {processSteps.map((step, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                   className={`relative flex flex-col lg:flex-row items-center ${
//                     index % 2 === 0 ? 'lg:flex-row-reverse' : ''
//                   }`}
//                 >
//                   {/* Content */}
//                   <div className={`lg:w-1/2 ${
//                     index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'
//                   }`}>
//                     <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
//                       <div className="flex items-center gap-4 mb-4">
//                         <div className="text-3xl font-bold text-blue-600">{step.step}</div>
//                         <div className="text-blue-600">{step.icon}</div>
//                         <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
//                       </div>
//                       <p className="text-gray-600">{step.description}</p>
//                     </div>
//                   </div>
                  
//                   {/* Timeline dot */}
//                   <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-blue-500 rounded-full hidden lg:block"></div>
                  
//                   {/* Empty space for alignment */}
//                   <div className="lg:w-1/2"></div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 px-4">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-12"
//         >
//           <Rocket className="w-16 h-16 mx-auto mb-8 opacity-80" />
//           <h2 className="text-4xl font-bold mb-6">Ready to Build Together?</h2>
//           <p className="text-xl mb-10 opacity-90">
//             Let's combine our expertise with your vision to create something extraordinary.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link 
//               href="/contact" 
//               className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
//             >
//               Start Your Project <ArrowRight className="w-5 h-5" />
//             </Link>
//             <Link 
//               href="/portfolio" 
//               className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-all"
//             >
//               View Our Work
//             </Link>
//           </div>
//         </motion.div>
//       </section>
//     </div>
//   );
// }