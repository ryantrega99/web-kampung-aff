import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  className = '',
  disabled,
  ...props 
}) => {
  // Style "Easy":
  // - rounded-full: Bentuk pil yang ramah
  // - active:scale-95: Efek tekan yang memuaskan
  // - hover:-translate-y-0.5: Efek timbul saat di-hover
  // - shadow: Bayangan lembut untuk kedalaman
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-200 transform active:scale-95 focus:outline-none focus:ring-4 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";
  
  const variants = {
    // Emerald: Fresh & Trustworthy
    primary: "bg-emerald-500 text-white hover:bg-emerald-400 focus:ring-emerald-200 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-0.5",
    // Orange: Energetic Action
    secondary: "bg-orange-500 text-white hover:bg-orange-400 focus:ring-orange-200 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5",
    // Outline: Sekarang pakai background emerald-50 biar gak putih polos
    outline: "border-2 border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 focus:ring-emerald-100 shadow-sm hover:shadow-md hover:-translate-y-0.5",
    // Danger: Soft Warning
    danger: "bg-rose-500 text-white hover:bg-rose-400 focus:ring-rose-200 shadow-lg shadow-rose-500/30 hover:shadow-rose-500/50 hover:-translate-y-0.5",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      {children}
    </button>
  );
};