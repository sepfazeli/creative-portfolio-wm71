"use client";

import { useState } from "react";

export default function Page() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Cascade Coffee Roasters",
      category: "branding",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop",
      description: "Complete brand identity system for artisan coffee company",
      tags: ["Brand Identity", "Packaging", "Print"],
    },
    {
      id: 2,
      title: "Momentum Fitness App",
      category: "digital",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
      description: "UI/UX design for iOS and Android fitness tracking platform",
      tags: ["UI/UX", "Mobile", "Product Design"],
    },
    {
      id: 3,
      title: "Azure Real Estate",
      category: "web",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
      description: "Luxury property showcase website with 3D virtual tours",
      tags: ["Web Design", "Development", "3D"],
    },
    {
      id: 4,
      title: "Harvest & Co Organic Foods",
      category: "branding",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop",
      description: "Organic food brand identity and packaging system",
      tags: ["Packaging", "Illustration", "Print"],
    },
    {
      id: 5,
      title: "Nexus Financial Dashboard",
      category: "digital",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      description: "Enterprise financial analytics dashboard redesign",
      tags: ["Dashboard", "Data Viz", "SaaS"],
    },
    {
      id: 6,
      title: "Stellar Music Festival",
      category: "print",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
      description: "Event branding and promotional campaign materials",
      tags: ["Event Design", "Print", "Marketing"],
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "CEO, Cascade Coffee Roasters",
      content:
        "Working with this designer transformed our brand completely. The attention to detail and understanding of our vision was exceptional. Our sales increased 340% after the rebrand.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Product Lead, Momentum Fitness",
      content:
        "The UI/UX work delivered exceeded all expectations. User engagement tripled and our app store rating went from 3.2 to 4.8 stars. A true professional who understands digital product design.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    },
    {
      id: 3,
      name: "Emily Thornton",
      role: "Founder, Azure Real Estate",
      content:
        "Our luxury properties needed a website that matched their caliber. The result was stunning—sophisticated, fast, and converted leads at 3x our previous rate. Absolutely worth every penny.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-[#0a1628] min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#0a1628]/95 backdrop-blur-md z-50 border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#hero" className="text-2xl font-bold text-white">
              Jordan <span className="text-cyan-400">Blake</span>
            </a>
            <div className="hidden md:flex space-x-8">
              <a
                href="#work"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                Work
              </a>
              <a
                href="#about"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#services"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                Services
              </a>
              <a
                href="#testimonials"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
                <span className="text-cyan-400 text-sm font-semibold">
                  Creative Director & Designer
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Crafting Digital
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Experiences
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Award-winning designer specializing in brand identity, digital
                products, and immersive web experiences that drive results and
                captivate audiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#work"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 text-center"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 rounded-full font-semibold hover:bg-cyan-500/10 transition-all duration-300 text-center"
                >
                  Start a Project
                </a>
              </div>
              <div className="mt-12 flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-cyan-400">150+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">50+</div>
                  <div className="text-gray-400">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">12</div>
                  <div className="text-gray-400">Design Awards</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=1000&fit=crop"
                  alt="Creative workspace"
                  className="rounded-2xl shadow-2xl shadow-cyan-500/20"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cyan-500/30 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Featured Work
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A curated selection of recent projects spanning brand identity,
              digital design, and creative direction
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["all", "branding", "digital", "web", "print"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 capitalize ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50"
                    : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-[#0f2039] border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f2039]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=900&fit=crop"
                alt="Jordan Blake portrait"
                className="rounded-2xl shadow-2xl shadow-cyan-500/20"
              />
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-cyan-500/30 rounded-2xl -z-10"></div>
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Design with Purpose,
                <span className="block text-cyan-400">Create with Passion</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                With over 10 years of experience in the creative industry, I've
                had the privilege of working with startups, Fortune 500
                companies, and everything in between. My approach combines
                strategic thinking with aesthetic excellence to deliver designs
                that not only look stunning but drive measurable business
                results.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I believe great design is invisible—it seamlessly guides users,
                elevates brands, and creates emotional connections. Whether it's
                a complete brand overhaul, a cutting-edge digital product, or an
                immersive web experience, I bring the same level of dedication
                and craft to every project.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-[#0a1628] rounded-xl border border-cyan-500/20">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    10+
                  </div>
                  <div className="text-gray-300">Years Experience</div>
                </div>
                <div className="p-6 bg-[#0a1628] rounded-xl border border-cyan-500/20">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    12
                  </div>
                  <div className="text-gray-300">Industry Awards</div>
                </div>
                <div className="p-6 bg-[#0a1628] rounded-xl border border-cyan-500/20">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    98%
                  </div>
                  <div className="text-gray-300">Client Satisfaction</div>
                </div>
                <div className="p-6 bg-[#0a1628] rounded-xl border border-cyan-500/20">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">
                    50+
                  </div>
                  <div className="text-gray-300">Global Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive design solutions tailored to elevate your brand and
              engage your audience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                Brand Identity
              </h3>
              <p className="text-gray-300 mb-4">
                Comprehensive brand strategy, logo design, visual identity
                systems, and brand guidelines that make your business
                unforgettable.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Logo & Visual Identity
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Brand Strategy
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Style Guides
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                UI/UX Design
              </h3>
              <p className="text-gray-300 mb-4">
                User-centered design for web and mobile applications that
                prioritize usability, accessibility, and delightful user
                experiences.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  User Research & Testing
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Wireframing & Prototyping
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Interface Design
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                Web Design
              </h3>
              <p className="text-gray-300 mb-4">
                Modern, responsive websites that combine stunning visuals with
                exceptional performance and seamless user experiences.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Responsive Design
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  E-commerce Solutions
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  CMS Integration
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                Packaging Design
              </h3>
              <p className="text-gray-300 mb-4">
                Stand out on shelves with packaging that captures attention,
                communicates value, and creates lasting impressions.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Product Packaging
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Label Design
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Print Production
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                Motion Graphics
              </h3>
              <p className="text-gray-300 mb-4">
                Bring your brand to life with engaging animations, explainer
                videos, and dynamic motion design for digital platforms.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Brand Animations
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Explainer Videos
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
                  Social Media Content
                </li>
              </ul>
            </div>

            <div className="p-8 bg-[#0f2039] rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"