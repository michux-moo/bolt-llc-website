import React, { useState } from 'react';
import { User, Target, Users, Briefcase, Zap, ArrowRight } from 'lucide-react';
import { ContactButton } from './components/ContactButton';
import { BlogLink } from './components/BlogLink';
import { LinkedInLink } from './components/LinkedInLink';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services'>('home');

  // Handle navigation based on URL
  React.useEffect(() => {
    const path = window.location.pathname;
    if (path === '/about') {
      setCurrentPage('about');
    } else if (path === '/services') {
      setCurrentPage('services');
    } else {
      setCurrentPage('home');
    }
  }, []);

  // Handle navigation clicks
  const handleNavigation = (page: 'home' | 'about' | 'services') => {
    setCurrentPage(page);
    const path = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({}, '', path);
  };

  if (currentPage === 'about') {
    return <AboutPage />;
  }

  if (currentPage === 'services') {
    return <ServicesPage />;
  }

  const services = [
    {
      icon: <User className="w-8 h-8" />,
      title: "Coaching & Mentoring",
      description: "Guide people at all stages in growing their skills as a PM or designer, using data to inform decisions, create hypotheses and experiments, perform research, and measure outcomes effectively."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Business Strategy Consulting",
      description: "Work with businesses to create a vision for tomorrow and a path to get there, while executing on solving real user problems today to move the needle for your business and delight users."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Contract Leadership",
      description: "Provide immediate in-house support as a contract product or design lead, offering experienced leadership to support your team or execute critical projects with precision."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Integration & Workflow",
      description: "Help non-engineers begin using AI within their workflow and teams, especially agentic AI prototyping. Start tackling how to create and design with AI for the future, not just today's chatbot."
    }
  ];

  const companies = [
    { name: "Company One", description: "Leading technology company focused on innovative solutions" },
    { name: "Company Two", description: "Global consulting firm specializing in digital transformation" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation variant="transparent" className="fixed w-full top-0 z-50" />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary-900 mb-12 text-center">About me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  With over 15 years of experience in product, design, strategy and leadership, I've helped companies create products that users love and businesses can scale.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  My approach combines iterative learning with user research, data-informed insights, and strategic thinking to solve complex problems.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => handleNavigation('about')}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                  >
                    Learn more about my experience
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-primary-100">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-primary-500" />
                    <span className="font-semibold text-gray-900">Strategic product thinking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-6 h-6 text-teal-500" />
                    <span className="font-semibold text-gray-900">Team leadership & coaching</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="w-6 h-6 text-accent-500" />
                    <span className="font-semibold text-gray-900">AI integration & innovation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-6 h-6 text-secondary-500" />
                    <span className="font-semibold text-gray-900">Hands-on Execution</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How I can help</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four key ways I support businesses and teams in creating exceptional products and experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-neutral-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="text-primary-500 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <ContactButton>
              Get started today
            </ContactButton>
          </div>
        </div>
      </section>

      {/* Support Section - Commented out temporarily */}
      {/* 
      <section className="py-20 bg-gradient-to-br from-accent-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How can I support your team?</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Let's start with a free discovery call where we can explore your challenges and opportunities together.
            </p>
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto">
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                During this time we can talk about whatever you need, or what is going on, to see how I can best support you. This can be anything from how to level up your team or yourself to crafting a vision and strategy. I look forward to chatting with you.
              </p>
              <ContactButton variant="secondary" />
            </div>
          </div>
        </div>
      </section>
      */}

      {/* Portfolio Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Companies I've worked with</h2>
            <p className="text-xl text-gray-600">
              Trusted by innovative companies to deliver exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {companies.map((company, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{company.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{company.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <a href="/" onClick={() => handleNavigation('home')}>
                  <img 
                    src="/MH_Logo_long.svg" 
                    alt="MHeffron Product and Design Consulting" 
                    className="h-8 brightness-0 invert hidden sm:block"
                  />
                  <img 
                    src="/MH_Logo_short.svg" 
                    alt="MHeffron Product and Design Consulting" 
                    className="h-8 brightness-0 invert sm:hidden"
                  />
                </a>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Transforming product visions into reality through strategic design, coaching, and proven methodologies.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Quick links</h3>
              <div className="space-y-3">
                <button onClick={() => handleNavigation('about')} className="text-gray-400 hover:text-white transition-colors block text-left">About</button>
                <button onClick={() => handleNavigation('services')} className="text-gray-400 hover:text-white transition-colors block text-left">Services</button>
                <BlogLink variant="footer" className="block" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Get in touch</h3>
              <div className="space-y-4">
                <a href="mailto:michelleheffronllc@gmail.com" className="text-gray-400 hover:text-white transition-colors flex items-center">
                  <span className="w-5 h-5 mr-3">✉</span>
                  michelleheffronllc@gmail.com
                </a>
                <LinkedInLink variant="footer" className="block" />
                <div className="pt-4">
                  <ContactButton variant="footer" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 MHeffron Product and Design Consulting. All rights reserved. | Building exceptional products, one strategy at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;