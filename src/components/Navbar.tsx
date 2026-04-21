import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 flex justify-center pointer-events-none ${
        isScrolled ? "py-4" : "py-8"
      }`}
    >
      <div className={`
        container max-w-7xl mx-6 flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 pointer-events-auto
        ${isScrolled ? "glass" : ""}
      `}>
        <Magnetic strength={0.2}>
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700 relative">
              <img 
                src="/favicon.svg" 
                alt="Mercurite Logo" 
                className="w-8 h-8 group-hover:drop-shadow-[0_0_8px_rgba(255,51,0,0.8)] transition-all duration-300"
              />
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter">MERCURITE</span>
          </div>
        </Magnetic>

        <div className="hidden md:flex items-center gap-8">
          {["Work", "Services", "Process", "About"].map((item) => (
            <div key={item}>
              <Magnetic strength={0.15}>
                <a 
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                </a>
              </Magnetic>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <Magnetic strength={0.2}>
              <button className="bg-ink text-white px-6 py-3 rounded-full text-sm font-black uppercase tracking-widest flex items-center gap-2 hover:bg-accent transition-all duration-300 group shadow-lg shadow-ink/10">
                Let's Build!
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>
          </div>
          
          <button 
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-surface"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-ink text-white z-[60] flex flex-col p-12 md:hidden pointer-events-auto"
          >
            <div className="flex justify-between items-center mb-20">
              <div className="flex items-center gap-2">
                <img src="/favicon.svg" alt="Logo" className="w-8 h-8" />
                <span className="font-display font-bold text-2xl tracking-tighter">MERCURITE</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            
            <div className="flex flex-col gap-8">
              {["Work", "Services", "Process", "About"].map((item, i) => (
                <motion.a 
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-5xl font-display font-bold hover:text-accent italic"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <div className="mt-auto">
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-accent text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xl"
              >
                Let's Chat!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
