import { motion } from "motion/react";
import { CheckCircle2, Sparkles, Heart } from "lucide-react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

const points = [
  {
    title: "Zero Templates",
    desc: "We build everything from scratch. No clunky code, no generic looks. Your site will be as unique as your thumbprint."
  },
  {
    title: "ROI over 'Pretty'",
    desc: "A pretty site that doesn't sell is just a digital paperweight. We build systems that actually make you money."
  },
  {
    title: "Lightning Fast",
    desc: "We're talkin' super-sonic speeds. Because nobody has time to wait more than 2 seconds for a page to load."
  },
  {
    title: "We're Humans",
    desc: "No corporate jargon. We speak real English (and code) and we're actually fun to work with."
  }
];

export default function WhyUs() {
  return (
    <section id="about" className="py-32 bg-white px-6 overflow-hidden">
      <div className="container max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-6xl md:text-8xl">Why Pick <span className="text-accent italic relative">
                Us?
                <Sparkles className="absolute -top-6 -right-6 text-accent w-8 h-8 animate-bounce" />
              </span></h2>
              <p className="text-2xl font-light text-ink/70 leading-relaxed relative">
                No fluff. No boring meetings. We've stripped away the agency nonsense to focus on what actually works for you.
                <Annotation className="-bottom-10 -right-20" delay={0.6} rotate={-5}>
                  Actual human help! 👋
                </Annotation>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                {points.map((point, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="w-12 h-12 bg-accent-soft rounded-xl flex items-center justify-center mb-6 text-accent group-hover:bg-accent group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl mb-3 font-bold">{point.title}</h3>
                    <p className="text-ink/60 font-medium leading-relaxed">{point.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-10">
                <Magnetic strength={0.2}>
                  <button className="bg-ink text-white px-10 py-5 rounded-full text-lg font-black uppercase tracking-widest hover:bg-accent transition-all shadow-xl shadow-ink/10">
                    Let's Do This!
                  </button>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-bg border-border border-8 rounded-[40px] overflow-hidden aspect-square relative"
            >
              <div className="absolute inset-0 bg-accent/5 p-12 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-4">
                    <div className="w-32 h-4 bg-ink/10 rounded-full" />
                    <div className="w-48 h-4 bg-ink/10 rounded-full" />
                  </div>
                  <div className="w-16 h-16 rounded-full bg-accent animate-pulse" />
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-border">
                  <div className="text-sm font-black uppercase tracking-widest text-accent mb-4 italic">The Advantage</div>
                  <div className="text-3xl font-display font-medium tracking-tight mb-2">94% Retention Rate</div>
                  <div className="text-ink/40 text-xs font-bold uppercase tracking-widest">Across global portfolio</div>
                </div>

                <div className="flex justify-end gap-4">
                  <div className="w-12 h-12 rounded-full bg-ink" />
                  <div className="w-12 h-12 rounded-full bg-ink/5 border border-ink/10" />
                </div>
              </div>
            </motion.div>
            
            {/* Decals */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent rounded-full blur-[100px] opacity-20 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
