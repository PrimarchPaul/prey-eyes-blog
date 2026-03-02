import { type ReactNode } from 'react';
import './Button.css';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';
  href?: string;
}

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  type = 'button',
  href 
}: ButtonProps) => {
  if (href) {
    return (
      <a 
        href={href} 
        className={`button button-${variant}`}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`button button-${variant}`}
    >
      {children}
    </button>
  );
};

export default Button;
