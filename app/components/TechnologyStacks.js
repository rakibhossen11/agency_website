"use client";

import { motion } from "framer-motion";
import { 
  Database, Code, Server, Globe, Cpu, Zap,
  Shield, GitBranch, Layers, Terminal, Rocket,
  CheckCircle, Clock, Users, Target, BarChart,
  ExternalLink, Github, Play, ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function TechnologyStacks() {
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

  // MERN Stack Section
  const mernStack = {
    name: "MERN Stack",
    description: "Full-stack JavaScript solution for modern web applications",
    color: "from-cyan-500 to-blue-600",
    icon: "⚛️",
    components: [
      { name: "MongoDB", role: "NoSQL Database", icon: "🍃" },
      { name: "Express.js", role: "Backend Framework", icon: "🚂" },
      { name: "React.js", role: "Frontend Library", icon: "⚛️" },
      { name: "Node.js", role: "Runtime Environment", icon: "🟢" },
    ],
    features: [
      "Single language (JavaScript/TypeScript)",
      "Real-time applications",
      "JSON-based data exchange",
      "Rich ecosystem and community",
      "Fast development cycle",
      "SPA & PWA capabilities"
    ],
    useCases: [
      "Social Media Platforms",
      "E-commerce Applications",
      "Real-time Chat Apps",
      "Content Management Systems",
      "Dashboard & Analytics Tools"
    ],
    projects: [
      { name: "TaskFlow Pro", type: "Project Management", status: "Completed" },
      { name: "ShopEase", type: "E-commerce Platform", status: "Live" },
      { name: "ChatConnect", type: "Real-time Messenger", status: "In Progress" },
    ],
    tech: ["TypeScript", "Redux", "Socket.io", "Mongoose", "JWT", "Webpack"]
  };

  // Django Section
  const djangoStack = {
    name: "Django",
    description: "High-level Python web framework for rapid development",
    color: "from-green-500 to-emerald-600",
    icon: "🐍",
    components: [
      { name: "Python", role: "Programming Language", icon: "🐍" },
      { name: "Django ORM", role: "Database Abstraction", icon: "🗄️" },
      { name: "Django REST", role: "API Framework", icon: "🔌" },
      { name: "PostgreSQL", role: "Relational Database", icon: "🐘" },
    ],
    features: [
      "Batteries-included framework",
      "Built-in admin panel",
      "Excellent documentation",
      "Scalable architecture",
      "Security by default",
      "DRY (Don't Repeat Yourself)"
    ],
    useCases: [
      "Enterprise Applications",
      "Data-heavy Platforms",
      "FinTech Solutions",
      "Educational Platforms",
      "Healthcare Systems"
    ],
    projects: [
      { name: "EduPortal", type: "Learning Management", status: "Completed" },
      { name: "FinTrack Pro", type: "Financial Analytics", status: "Live" },
      { name: "HealthCare+", type: "Medical Records", status: "In Progress" },
    ],
    tech: ["Django REST Framework", "Celery", "Redis", "Docker", "Nginx", "Gunicorn"]
  };

  // Laravel Section
  const laravelStack = {
    name: "Laravel",
    description: "Elegant PHP framework for web artisans",
    color: "from-red-500 to-orange-600",
    icon: "🔥",
    components: [
      { name: "PHP", role: "Server Language", icon: "🐘" },
      { name: "Eloquent ORM", role: "ActiveRecord ORM", icon: "✨" },
      { name: "Blade", role: "Templating Engine", icon: "🔪" },
      { name: "MySQL", role: "Relational Database", icon: "🐬" },
    ],
    features: [
      "Elegant syntax",
      "Built-in authentication",
      "Artisan CLI tool",
      "Queue management",
      "Task scheduling",
      "Testing capabilities"
    ],
    useCases: [
      "E-commerce Platforms",
      "CRM Systems",
      "Booking Systems",
      "SaaS Applications",
      "Content Portals"
    ],
    projects: [
      { name: "BookingMaster", type: "Reservation System", status: "Completed" },
      { name: "CRM Elite", type: "Customer Relationship", status: "Live" },
      { name: "MarketPlace Pro", type: "Multi-vendor Platform", status: "In Progress" },
    ],
    tech: ["Livewire", "Inertia.js", "Vue.js", "Redis", "Horizon", "Socialite"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Our <span className="text-blue-600">Technology Stacks</span>
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expertise in modern technology stacks to build scalable, secure, and high-performance applications
          </p>
        </div>

        {/* MERN Stack Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <div className={`bg-gradient-to-r ${mernStack.color} p-8 text-white`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{mernStack.icon}</div>
                  <div>
                    <h2 className="text-4xl font-bold">{mernStack.name}</h2>
                    <p className="text-lg opacity-90">{mernStack.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                  <Zap className="w-5 h-5" />
                  <span className="font-semibold">JavaScript Full Stack</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Components */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Layers className="w-6 h-6 text-blue-600" />
                    Stack Components
                  </h3>
                  <div className="space-y-4">
                    {mernStack.components.map((component, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl">{component.icon}</div>
                        <div>
                          <div className="font-bold text-gray-900">{component.name}</div>
                          <div className="text-sm text-gray-600">{component.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    Key Features
                  </h3>
                  <div className="space-y-3">
                    {mernStack.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-6 flex items-center gap-2">
                    <Target className="w-6 h-6 text-purple-600" />
                    Use Cases
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {mernStack.useCases.map((useCase, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects & Tech */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Rocket className="w-6 h-6 text-orange-600" />
                    Sample Projects
                  </h3>
                  <div className="space-y-4 mb-8">
                    {mernStack.projects.map((project, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <div className="font-bold text-gray-900">{project.name}</div>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            project.status === 'Live' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">{project.type}</div>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 mb-3">Related Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {mernStack.tech.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-semibold">Average Development Time</div>
                    <div className="text-gray-600">4-8 weeks for MVP</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    <Play className="w-5 h-5" /> View MERN Demo
                  </button>
                  <Link 
                    href="/contact?stack=mern" 
                    className="flex items-center gap-2 border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                  >
                    Start MERN Project <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Django Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <div className={`bg-gradient-to-r ${djangoStack.color} p-8 text-white`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{djangoStack.icon}</div>
                  <div>
                    <h2 className="text-4xl font-bold">{djangoStack.name}</h2>
                    <p className="text-lg opacity-90">{djangoStack.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold">Security Focused</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Components */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Server className="w-6 h-6 text-green-600" />
                    Stack Architecture
                  </h3>
                  <div className="space-y-4">
                    {djangoStack.components.map((component, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl">{component.icon}</div>
                        <div>
                          <div className="font-bold text-gray-900">{component.name}</div>
                          <div className="text-sm text-gray-600">{component.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    Django Advantages
                  </h3>
                  <div className="space-y-3">
                    {djangoStack.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-6 flex items-center gap-2">
                    <Database className="w-6 h-6 text-emerald-600" />
                    Ideal For
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {djangoStack.useCases.map((useCase, index) => (
                      <span key={index} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects & Tech */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Rocket className="w-6 h-6 text-orange-600" />
                    Django Projects
                  </h3>
                  <div className="space-y-4 mb-8">
                    {djangoStack.projects.map((project, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-xl hover:border-green-300 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <div className="font-bold text-gray-900">{project.name}</div>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            project.status === 'Live' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">{project.type}</div>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 mb-3">Ecosystem Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {djangoStack.tech.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="flex items-center gap-4">
                  <BarChart className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-semibold">Performance</div>
                    <div className="text-gray-600">High scalability for data-heavy apps</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    <Github className="w-5 h-5" /> Django Code Samples
                  </button>
                  <Link 
                    href="/contact?stack=django" 
                    className="flex items-center gap-2 border border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
                  >
                    Start Django Project <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Laravel Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            <div className={`bg-gradient-to-r ${laravelStack.color} p-8 text-white`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{laravelStack.icon}</div>
                  <div>
                    <h2 className="text-4xl font-bold">{laravelStack.name}</h2>
                    <p className="text-lg opacity-90">{laravelStack.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                  <Terminal className="w-5 h-5" />
                  <span className="font-semibold">Developer Friendly</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Components */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Code className="w-6 h-6 text-red-600" />
                    Framework Structure
                  </h3>
                  <div className="space-y-4">
                    {laravelStack.components.map((component, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl">{component.icon}</div>
                        <div>
                          <div className="font-bold text-gray-900">{component.name}</div>
                          <div className="text-sm text-gray-600">{component.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    Laravel Benefits
                  </h3>
                  <div className="space-y-3">
                    {laravelStack.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-6 flex items-center gap-2">
                    <Users className="w-6 h-6 text-orange-600" />
                    Perfect For
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {laravelStack.useCases.map((useCase, index) => (
                      <span key={index} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects & Tech */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Rocket className="w-6 h-6 text-orange-600" />
                    Laravel Projects
                  </h3>
                  <div className="space-y-4 mb-8">
                    {laravelStack.projects.map((project, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-xl hover:border-red-300 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <div className="font-bold text-gray-900">{project.name}</div>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            project.status === 'Live' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">{project.type}</div>
                      </div>
                    ))}
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 mb-3">Package Ecosystem</h4>
                  <div className="flex flex-wrap gap-2">
                    {laravelStack.tech.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="flex items-center gap-4">
                  <GitBranch className="w-5 h-5 text-gray-400" />
                  <div>
                    <div className="font-semibold">Development Speed</div>
                    <div className="text-gray-600">Rapid prototyping with Artisan</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                    <Play className="w-5 h-5" /> Laravel Demo
                  </button>
                  <Link 
                    href="/contact?stack=laravel" 
                    className="flex items-center gap-2 border border-red-600 text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
                  >
                    Start Laravel Project <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Comparison Table */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Stack Comparison
            </h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-4 px-6 text-left text-gray-600 font-semibold">Feature</th>
                    <th className="py-4 px-6 text-center">
                      <div className="text-cyan-600 font-bold">MERN Stack</div>
                    </th>
                    <th className="py-4 px-6 text-center">
                      <div className="text-green-600 font-bold">Django</div>
                    </th>
                    <th className="py-4 px-6 text-center">
                      <div className="text-red-600 font-bold">Laravel</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: "Primary Language", mern: "JavaScript/TypeScript", django: "Python", laravel: "PHP" },
                    { feature: "Learning Curve", mern: "Moderate", django: "Steep", laravel: "Gentle" },
                    { feature: "Development Speed", mern: "Fast", django: "Very Fast", laravel: "Rapid" },
                    { feature: "Scalability", mern: "Excellent", django: "Excellent", laravel: "Good" },
                    { feature: "Real-time Apps", mern: "Excellent", django: "Good", laravel: "Good" },
                    { feature: "API Development", mern: "Excellent", django: "Excellent", laravel: "Excellent" },
                    { feature: "Community Size", mern: "Large", django: "Large", laravel: "Very Large" },
                    { feature: "Best For", mern: "SPAs, Real-time apps", django: "Data-heavy, Enterprise", laravel: "Traditional Web Apps" },
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-6 font-medium text-gray-900">{row.feature}</td>
                      <td className="py-4 px-6 text-center">
                        <span className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-sm">
                          {row.mern}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {row.django}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                          {row.laravel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all"
              >
                <ExternalLink className="w-5 h-5" />
                Get Free Consultation for Your Project
              </Link>
              <p className="text-gray-600 mt-4">
                Not sure which stack is right for you? Our experts will help you choose the best technology for your specific needs.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}