import React from 'react';
import { ExternalLink } from 'lucide-react';

interface BlogLinkProps {
  variant?: 'nav' | 'footer';
  className?: string;
}

export const BlogLink: React.FC<BlogLinkProps> = ({ 
  variant = 'nav',
  className = '' 
}) => {
  const blogUrl = 'https://www.linkedin.com/newsletters/exploring-design-past-future-7292973136713519104';
  
  const baseClasses = 'transition-colors flex items-center';
  
  const variantClasses = {
    nav: 'text-gray-50 hover:text-secondary-500',
    footer: 'text-gray-400 hover:text-white'
  };

  return (
    <a 
      href={blogUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      Blog <ExternalLink className="w-4 h-4 ml-1" />
    </a>
  );
};