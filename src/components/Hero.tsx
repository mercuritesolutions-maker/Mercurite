import { motion } from "motion/react";
import { ArrowRight, Sparkles, Zap, Heart, MousePointer2, Smile } from "lucide-react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 overflow-hidden bg-bg">
      {/* Background System Nodes / Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#1c1917_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <div className="container max-w-7xl px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -10 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: [0, -10, 10, -5, 5, 0],
            }}
            transition={{ 
              opacity: { duration: 0.3 },
              scale: { type: "spring", stiffness: 260, damping: 20 },
              rotate: { delay: 0.2, duration: 0.5 }
            }}
            className="flex items-center gap-2 px-6 py-2 bg-accent text-white rounded-full mb-8 shadow-xl shadow-accent/20"
          >
            <Smile className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Anti-Template Club</span>
          </motion.div>

          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.85] text-balance font-display font-bold"
            >
              Templates are <br /> 
              <span className="text-accent italic relative inline-block group">
                Boooooring.
                <motion.svg 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute -bottom-2 left-0 w-full h-4 text-accent/30 pointer-events-none" 
                  viewBox="0 0 100 10" 
                  preserveAspectRatio="none"
                >
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </motion.svg>
              </span> <br />
              We build cool systems.
            </motion.h1>

            <Annotation className="-top-12 -right-20" delay={1.2} rotate={-10}>
              100% Custom!
            </Annotation>
            
            <Annotation className="top-1/2 -left-20" delay={1.5} rotate={15}>
              No generic stuff here →
            </Annotation>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-ink/70 max-w-2xl mb-12 font-medium leading-relaxed"
          >
            We're a squad of creative geeks building web apps that actually grow your business. 
            No fluff, just pure digital magic. ✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Magnetic strength={0.2}>
              <button className="bg-accent text-white px-12 py-6 rounded-full text-xl font-black uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-accent/30 group">
                Let's Chat!
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>
            
            <Magnetic strength={0.15}>
              <button className="bg-white text-ink border-2 border-border px-12 py-6 rounded-full text-xl font-black uppercase tracking-widest flex items-center gap-3 hover:bg-surface transition-all">
                The Goods
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Floating Interactive Elements */}
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          rotate: [5, -5, 5]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 -left-10 w-72 h-44 bg-white border border-border rounded-3xl shadow-premium p-6 hidden lg:block z-20 cursor-grab active:cursor-grabbing group"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-accent text-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-black text-accent uppercase tracking-widest">Efficiency</div>
            <div className="text-lg font-bold">Turbo Mode</div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-3 bg-surface rounded-full w-full overflow-hidden">
             <motion.div 
               animate={{ x: ["-100%", "100%"] }}
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               className="h-full w-1/2 bg-accent/20"
             />
          </div>
          <div className="h-3 bg-surface rounded-full w-2/3"></div>
        </div>
      </motion.div>

      <motion.div
        animate={{ 
          y: [0, 30, 0],
          rotate: [-5, 5, -5]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 -right-10 w-80 h-56 bg-ink text-white rounded-3xl shadow-premium p-8 hidden lg:block z-20 overflow-hidden"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="text-sm font-black tracking-widest uppercase text-white/40">Growth Lab</div>
          <Heart className="w-5 h-5 text-accent animate-pulse" />
        </div>
        <div className="flex items-end gap-3 h-20">
          {[40, 70, 45, 90, 65, 80].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 1, delay: 1.5 + (i * 0.1) }}
              className="flex-1 bg-accent rounded-t-lg relative group"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                +{h}%
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Playful Stickers */}
      <motion.div 
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-[15%] w-16 h-16 bg-accent-soft rounded-full flex items-center justify-center border border-accent/20 hidden xl:flex"
      >
        <Sparkles className="text-accent" />
      </motion.div>
    </section>
  );
}
