import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { soundManager } from '../audio';
import { cn } from '../../utils/cn';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'danger' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  onClick,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundManager.playClick();
    if (onClick) onClick(e);
  };

  const baseStyles = "relative font-cinzel font-bold tracking-wide uppercase rounded-xl transition-all duration-200 select-none flex items-center justify-center gap-2 overflow-hidden shadow-lg active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-gradient-to-b from-amber-600 to-amber-900 border-2 border-amber-500 text-amber-100 hover:from-amber-500 hover:to-amber-800 shadow-amber-900/50",
    gold: "bg-gradient-to-b from-yellow-400 via-amber-500 to-amber-700 border-2 border-yellow-300 text-amber-950 font-black hover:from-yellow-300 hover:to-amber-600 shadow-amber-500/30",
    secondary: "bg-gradient-to-b from-stone-800 to-stone-950 border-2 border-amber-900/80 text-amber-200 hover:border-amber-700 hover:text-amber-100",
    danger: "bg-gradient-to-b from-red-700 to-rose-950 border-2 border-red-500 text-red-100 hover:from-red-600 hover:to-rose-900 shadow-red-950/50",
    ghost: "bg-transparent border-2 border-transparent text-amber-300 hover:bg-amber-950/40 hover:border-amber-900/50 shadow-none"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      onClick={handleClick}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};
