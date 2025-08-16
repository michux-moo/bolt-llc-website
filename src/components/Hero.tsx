import React from 'react';
import { ContactButton } from './ContactButton';

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
}

export const Hero: React.FC<HeroProps> = ({
  title = "Transform your product vision into reality",
  subtitle = "Strategic design consulting & product leadership",
  description = "I help businesses and teams bridge the gap between product visions and measurable outcomes through strategic design, data-informed decision making, and proven methodologies.",
  backgroundImage = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  overlayOpacity = 0.5
}) => {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div 
          className="absolute inset-0 bg-gray-900"
          style={{ opacity: overlayOpacity }}
        ></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-40 flex-1 flex items-center pt-20 md:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl mx-auto text-center">
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-neutral-200 font-medium mb-4 tracking-wide">
              {subtitle}
            </p>
            
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              {title}
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
              {description}
            </p>
            
            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <ContactButton className="bg-primary-500 text-white px-10 py-5 text-xl hover:bg-primary-600 shadow-2xl">
                Start your project
              </ContactButton>
              <a 
                href="/services" 
                className="border-2 border-white text-white px-10 py-5 rounded-lg text-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-2xl backdrop-blur-sm"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-40 pb-8 flex justify-center hidden md:flex">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};