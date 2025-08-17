import React from 'react';
import { ArrowLeft, User, Target, Briefcase, Zap } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { BlogLink } from './BlogLink';
import { LinkedInLink } from './LinkedInLink';
import { Navigation } from './Navigation';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: <User className="w-8 h-8" />,
      title: "Coaching & mentoring",
      description: "Guide people at all stages in growing their skills as a PM or designer, using data to inform decisions, create hypotheses and experiments, perform research, and measure outcomes effectively."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Business strategy consulting",
      description: "Work with businesses to create a vision for tomorrow and a path to get there, while executing on solving real user problems today to move the needle for your business and delight users."
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Contract leadership",
      description: "Provide immediate in-house support as a contract product or design lead, offering experienced leadership to support your team or execute critical projects with precision."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI integration & workflow",
      description: "Help non-engineers begin using AI within their workflow and teams, especially agentic AI prototyping. Start tackling how to create and design with AI for the future, not just today's chatbot."
    }
  ];

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {/* Navigation */}
      <Navigation variant="dark" className="sticky top-0 z-50" />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-white mb-6">Services</h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Four key ways I support businesses and teams in creating exceptional products and experiences
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-dark-700/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-500/20 hover:border-primary-400/40">
                <div className="text-secondary-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{service.description}</p>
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

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to transform your product vision?</h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let's discuss how strategic design and innovative thinking can drive your business forward.
            </p>
            <ContactButton className="bg-secondary-500 text-white hover:bg-secondary-600 px-10 py-5 text-xl font-semibold shadow-2xl">
              Start the conversation
            </ContactButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-primary-500/20 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <a href="/">
                  <img 
                    src="/MH_Logo_long.svg" 
                    alt="MHeffron Product and Design Consulting" 
                    className="h-8 brightness-0 invert"
                  />
                </a>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Transforming product visions into reality through strategic design, coaching, and proven methodologies.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Quick links</h3>
              <div className="space-y-3">
                <a href="/about" className="text-gray-300 hover:text-secondary-400 transition-colors block">About</a>
                <a href="/services" className="text-gray-300 hover:text-secondary-400 transition-colors block">Services</a>
                <BlogLink variant="footer" className="block" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Get in touch</h3>
              <div className="space-y-4">
                <a href="mailto:michelleheffronllc@gmail.com" className="text-gray-300 hover:text-secondary-400 transition-colors flex items-center">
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
          
          <div className="border-t border-primary-500/20 mt-12 pt-8 text-center">
            <p className="text-gray-300">
              © 2025 MHeffron Product and Design Consulting. All rights reserved. | Building exceptional products, one strategy at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};