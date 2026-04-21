import { motion } from "motion/react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

export default function Footer() {
  return (
    <footer className="py-20 bg-ink text-white border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-sm">
            <Magnetic strength={0.2}>
              <div className="flex items-center gap-2 mb-8 cursor-pointer group">
                <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform">
                  <div className="w-3 h-3 bg-ink rounded-full"></div>
                </div>
                <span className="font-display font-bold text-3xl tracking-tighter">MERCURITE</span>
              </div>
            </Magnetic>
            <p className="text-white/50 text-lg leading-relaxed">
              We're a squad of digital wizards building cool stuff for cool people. 
              Globally remote, born in the Philippines.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
            <div className="space-y-6">
              <div className="text-xs font-black uppercase tracking-widest text-white/20">Menu</div>
              <div className="flex flex-col gap-4">
                {["Work", "Services", "Process", "About"].map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-white transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="text-xs font-black uppercase tracking-widest text-white/20">Connect</div>
              <div className="flex flex-col gap-4">
                {["Instagram", "LinkedIn", "Twitter", "Dribbble"].map(item => (
                  <a key={item} href="#" className="text-white/70 hover:text-white transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="text-xs font-black uppercase tracking-widest text-white/20">Legal</div>
              <div className="flex flex-col gap-4">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
                  <a key={item} href="#" className="text-white/70 hover:text-white transition-colors">{item}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-xs font-black uppercase tracking-widest text-white/20 relative">
          <Annotation className="-top-20 right-0" delay={0.8} rotate={-10}>
            Peace out! ✌️
          </Annotation>
          <div>© 2024 MERCURITE SYSTEMS CO. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              SYSTEM STATUS: VIBING
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
