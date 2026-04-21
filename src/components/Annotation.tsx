import { motion } from "motion/react";
import { ReactNode } from "react";

interface AnnotationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
  x?: number;
  y?: number;
}

export default function Annotation({ 
  children, 
  className = "", 
  delay = 0, 
  rotate = -5,
  x = 0,
  y = 0
}: AnnotationProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8, rotate, x, y }}
      whileInView={{ opacity: 1, scale: 1, rotate, x, y }}
      viewport={{ once: true }}
      transition={{ 
        delay, 
        type: "spring", 
        stiffness: 200, 
        damping: 15 
      }}
      className={`absolute z-30 pointer-events-none block ${className}`}
    >
      <span className="font-hand text-3xl text-accent whitespace-nowrap block">
        {children}
      </span>
    </motion.span>
  );
}
