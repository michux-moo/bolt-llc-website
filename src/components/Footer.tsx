import React from 'react';
import { Mail } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { BlogLink } from './BlogLink';
import { LinkedInLink } from './LinkedInLink';

interface FooterProps {
  variant?: 'light' | 'dark';
}

export const Footer: React.FC<FooterProps> = ({ variant = 'dark' }) => {
  const handleNavigation = (page: 'home' | 'about' | 'services') => {
    const path = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({}, '', path);
    // Trigger a page reload to handle navigation
    window.location.reload();
  };

  const getBackgroundClasses = () => {
    return variant === 'light' 
      ? 'bg-gray-100 text-gray-900 border-t border-gray-200' 
      : 'bg-gray-900 text-white';
  };

  const getLogoClasses = () => {
    return variant === 'light' 
      ? '' 
      : 'brightness-0 invert';
  };

  const getTextClasses = () => {
    return variant === 'light'
      ? 'text-gray-600'
      : 'text-gray-400';
  };

  const getHoverClasses = () => {
    return variant === 'light'
      ? 'hover:text-primary-500'
      : 'hover:text-white';
  };

  const getBorderClasses = () => {
    return variant === 'light'
      ? 'border-gray-300'
      : 'border-gray-800';
  };

  return (
    <footer className={`${getBackgroundClasses()} py-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <a href="/" onClick={() => handleNavigation('home')}>
                <img 
                  src="/MH_Logo_long.svg" 
                  alt="MHeffron Product and Design Consulting" 
                  className={`h-8 ${getLogoClasses()} hidden sm:block`}
                />
                <img 
                  src="/MH_Logo_short.svg" 
                  alt="MHeffron Product and Design Consulting" 
                  className={`h-8 ${getLogoClasses()} sm:hidden`}
                />
              </a>
            </div>
            <p className={`${getTextClasses()} leading-relaxed`}>
              Transforming product visions into reality through strategic design, coaching, and proven methods.
            </p>
          </div>
           
          {/* <div>
            <h3 className={`text-lg font-semibold mb-6 ${variant === 'light' ? 'text-gray-900' : 'text-white'}`}>Quick links</h3>
            <div className="space-y-3">
              <button 
                onClick={() => handleNavigation('about')} 
                className={`${getTextClasses()} ${getHoverClasses()} transition-colors block text-left`}
              >
                About
              </button>
              <button 
                onClick={() => handleNavigation('services')} 
                className={`${getTextClasses()} ${getHoverClasses()} transition-colors block text-left`}
              >
                Services
              </button>
              <BlogLink variant={variant === 'light' ? 'nav' : 'footer'} className="block" />
            </div>
          </div> */}
          
          <div>
            <h3 className={`text-lg font-semibold mb-6 ${variant === 'light' ? 'text-gray-900' : 'text-gray-50'}`}>Get in touch</h3>
            <div className="space-y-4">
              <a 
                href="mailto:michelleheffronllc@gmail.com" 
                className={`${getTextClasses()} ${getHoverClasses()} transition-colors flex items-center`}
              >
                <Mail className="w-5 h-5 mr-3" />
                michelleheffronllc@gmail.com
              </a>
              <LinkedInLink variant={variant === 'light' ? 'nav' : 'footer'} className="block" />

            </div>
          </div>

              <div className="pt-4">
                <ContactButton variant="footer" />
              </div>
        
        </div>
        
        <div className={`border-t ${getBorderClasses()} mt-12 pt-4 text-center`}>
          <p className={getTextClasses()}>
            © 2025 MHeffron Product and Design Consulting. All rights reserved. | Building exceptional products, one strategy at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};