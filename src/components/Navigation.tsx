import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { BlogLink } from './BlogLink';

interface NavigationProps {
  variant?: 'transparent' | 'solid' | 'dark';
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  variant = 'solid',
  className = '' 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get current pathname to determine active link
  const currentPath = window.location.pathname;

  const getBaseClasses = () => {
    switch (variant) {
      case 'transparent':
        return 'bg-black/50 backdrop-blur-lg border-b border-primary-600/10';
      case 'dark':
        return 'bg-dark-900/95 backdrop-blur-md border-b border-primary-500/20';
      default:
        return 'bg-white border-b border-gray-200';
    }
  };

  const getLogoClasses = () => {
    return (variant === 'transparent' || variant === 'dark') 
      ? 'brightness-0 invert'
      : '';
  };

  const getLinkClasses = (path: string) => {
    const isActive = currentPath === path;
    
    switch (variant) {
      case 'transparent':
        return isActive 
          ? 'text-teal-500 font-bold text-xl hover:text-secondary-500' 
          : 'text-gray-100 font-semibold text-lg hover:text-secondary-500';
      case 'dark':
        return isActive 
          ? 'text-secondary-400 hover:text-secondary-300' 
          : 'text-gray-100 hover:text-white';
      default:
        return isActive 
          ? 'text-teal-500 font-bold hover:text-secondary-700' 
          : 'text-gray-600 hover:text-secondary-500';
    }
  };

  const getMobileButtonClasses = () => {
    switch (variant) {
      case 'transparent':
        return 'hover:bg-white/10 text-white';
      case 'dark':
        return 'hover:bg-primary-500/10 text-white';
      default:
        return 'hover:bg-gray-100';
    }
  };

  const getMobileBorderClasses = () => {
    switch (variant) {
      case 'transparent':
        return 'border-white/10';
      case 'dark':
        return 'border-primary-500/20';
      default:
        return 'border-gray-100';
    }
  };

  return (
    <nav className={`${getBaseClasses()} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3 min-w-0 flex-shrink-0">
            <a href="/" className="flex items-center">
              <img 
                src="/MH_Logo_long.svg" 
                alt="MHeffron Product and Design Consulting" 
                className={`h-10 ${getLogoClasses()} hidden sm:block`}
              />
              <img 
                src="/MH_Logo_short.svg" 
                alt="MHeffron Product and Design Consulting" 
                className={`h-10 ${getLogoClasses()} sm:hidden`}
              />
            </a>
          </div>

          {/* Spacer to maintain minimum 100px gap */}
          <div className="hidden md:block flex-1 min-w-[100px]"></div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 flex-shrink-0">
            <a href="/about" className={`${getLinkClasses('/about')} transition-colors font-bold`}>About</a>
            <a href="/services" className={`${getLinkClasses('/services')} transition-colors font-bold`}>Services</a>
            <BlogLink variant="nav" className={`${getLinkClasses('/blog')} font-bold`} />
            <ContactButton variant="primary" />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${getMobileButtonClasses()}`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`lg:hidden py-4 border-t ${getMobileBorderClasses()}`}>
            <div className="flex flex-col space-y-4">
              <a 
                href="/about" 
                className={`${getLinkClasses('/about')} transition-colors`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="/services" 
                className={`${getLinkClasses('/services')} transition-colors`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <BlogLink variant="nav" className={getLinkClasses('/blog')} />
              <ContactButton className="text-center" />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};