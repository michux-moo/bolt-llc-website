import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ContactButton } from './ContactButton';
import { BlogLink } from './BlogLink';

interface NavigationProps {
  variant?: 'transparent' | 'solid';
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  variant = 'solid',
  className = '' 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const baseClasses = variant === 'transparent' 
    ? 'bg-black/40 backdrop-blur-md border-b border-white/10'
    : 'bg-white border-b border-gray-200';

  const logoClasses = variant === 'transparent' 
    ? 'brightness-0 invert'
    : '';

  const linkClasses = variant === 'transparent'
    ? 'text-white/90 hover:text-white'
    : 'text-gray-600 hover:text-primary-500';

  const mobileButtonClasses = variant === 'transparent'
    ? 'hover:bg-white/10 text-white'
    : 'hover:bg-gray-100';

  const mobileBorderClasses = variant === 'transparent'
    ? 'border-white/10'
    : 'border-gray-100';

  return (
    <nav className={`${baseClasses} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3 min-w-0 flex-shrink-0">
            <a href="/" className="flex items-center">
              <img 
                src="/MH_Logo_long.svg" 
                alt="MHeffron Product and Design Consulting" 
                className={`h-10 ${logoClasses} hidden sm:block`}
              />
              <img 
                src="/MH_Logo_short.svg" 
                alt="MHeffron Product and Design Consulting" 
                className={`h-10 ${logoClasses} sm:hidden`}
              />
            </a>
          </div>

          {/* Spacer to maintain minimum 100px gap */}
          <div className="hidden md:block flex-1 min-w-[100px]"></div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 flex-shrink-0">
            <a href="/about" className={`${linkClasses} transition-colors font-bold`}>About</a>
            <a href="/services" className={`${linkClasses} transition-colors font-bold`}>Services</a>
            <BlogLink variant="nav" className={`${linkClasses} font-bold`} />
            <ContactButton className="px-4 py-2 text-sm" />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${mobileButtonClasses}`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden py-4 border-t ${mobileBorderClasses}`}>
            <div className="flex flex-col space-y-4">
              <a 
                href="/about" 
                className={`${linkClasses} transition-colors`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="/services" 
                className={`${linkClasses} transition-colors`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <BlogLink variant="nav" className={linkClasses} />
              <ContactButton className="text-center" />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};