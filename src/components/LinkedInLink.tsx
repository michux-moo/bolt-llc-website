import React from 'react';
import { ExternalLink, Linkedin } from 'lucide-react';

interface LinkedInLinkProps {
  variant?: 'nav' | 'footer';
  className?: string;
}

export const LinkedInLink: React.FC<LinkedInLinkProps> = ({ 
  variant = 'nav',
  className = '' 
}) => {
  const linkedInUrl = 'https://www.linkedin.com/in/michelleheffron/';
  
  const baseClasses = 'transition-colors flex items-center';
  
  const variantClasses = {
    nav: 'text-gray-600 hover:text-primary-500',
    footer: 'text-gray-400 hover:text-white'
  };

  return (
    <a 
      href={linkedInUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      aria-label="Visit LinkedIn profile"
    >
      <Linkedin className="w-5 h-5 mr-3" />
      LinkedIn <ExternalLink className="w-4 h-4 ml-1" />
    </a>
  );
};