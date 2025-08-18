import React from 'react';
import { ChevronRight, Mail } from 'lucide-react';

interface ContactButtonProps {
  variant?: 'primary' | 'secondary' | 'footer' | 'dark';
  children?: React.ReactNode;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({ 
  variant = 'primary', 
  children,
  className = '' 
}) => {
  const email = 'michelleheffronllc@gmail.com';
  
  const baseClasses = 'font-semibold transition-colors inline-flex items-center';
  
  const variantClasses = {
    primary: 'bg-secondary-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-secondary-600 shadow-lg',
    secondary: 'bg-secondary-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-secondary-600 shadow-lg',
    footer: 'bg-secondary-500 text-white px-6 py-3 rounded-lg hover:bg-secondary-600 shadow-lg',
    dark: 'bg-secondary-500 text-white px-8 py-4 rounded-lg text-lg hover:bg-secondary-600 shadow-2xl'
  };

  const defaultText = {
    primary: 'Contact Me',
    secondary: 'Schedule Your Free Discovery Call',
    footer: 'Start a Conversation',
    dark: 'Contact Me'
  };

  const defaultIcon = {
    primary: <ChevronRight className="w-5 h-5 ml-2" />,
    secondary: <Mail className="w-5 h-5 ml-2" />,
    footer: <ChevronRight className="w-4 h-4 ml-2" />,
    dark: <ChevronRight className="w-5 h-5 ml-2" />
  };

  return (
    <a 
      href={`mailto:${email}`} 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children || defaultText[variant]}
      {defaultIcon[variant]}
    </a>
  );
};