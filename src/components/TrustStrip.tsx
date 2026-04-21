import { motion } from "motion/react";

const items = [
  "Built for real businesses",
  "Custom-built systems",
  "Performance-first",
  "High Conversion Rate",
  "Global Reputation"
];

export default function TrustStrip() {
  return (
    <div className="w-full py-12 border-y border-border bg-white relative overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center px-10"
        >
          {[...items, ...items, ...items].map((text, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-xl font-display font-medium tracking-tight uppercase">{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
