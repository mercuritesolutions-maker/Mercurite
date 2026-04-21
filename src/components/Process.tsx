import { motion } from "motion/react";
import Annotation from "./Annotation";

const steps = [
  {
    title: "The Vibe Check",
    desc: "We hang out, talk about your dreams, and figure out how to make 'em real. No boring boardroom vibes here.",
    color: "bg-ink"
  },
  {
    title: "The Blueprint",
    desc: "We sketch out the plan. It's like Lego, but for your business. We make sure every piece fits perfectly.",
    color: "bg-ink"
  },
  {
    title: "The Lab",
    desc: "This is where the magic happens. We're typing away, caffeinated, building your system from scratch.",
    color: "bg-accent"
  },
  {
    title: "Blast Off",
    desc: "We hit the 'go' button. But we don't just leave you there. We make sure everything is smooth sailing.",
    color: "bg-ink"
  },
  {
    title: "Level Up",
    desc: "Your business grows, and so does your site. We're here to keep adding cool new powers to your system.",
    color: "bg-ink"
  }
];

export default function Process() {
  return (
    <section id="process" className="py-32 bg-bg px-6 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-24 relative">
          <h2 className="text-6xl md:text-8xl mb-8">How the <span className="italic text-accent">magic</span> happens</h2>
          <p className="text-xl text-ink/60 font-medium max-w-2xl mx-auto">
            It's not just code. It's a carefully crafted system designed to take you to the moon. 🚀
          </p>
          <Annotation className="-top-10 left-10" delay={0.3} rotate={-10}>
            Our Secret Sauce! 🥫
          </Annotation>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 h-full">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 50, rotate: i % 2 === 0 ? -5 : 5 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.1, 
                type: "spring",
                stiffness: 100
              }}
              className={`${step.color} ${i === 2 ? 'text-white shadow-2xl scale-105 z-10 lg:-translate-y-4' : 'text-white/70'} p-8 rounded-[2rem] flex flex-col justify-between min-h-[400px] border border-white/10 hover:scale-[1.02] transition-transform`}
            >
              <div>
                <div className="text-sm font-black uppercase tracking-[0.3em] opacity-40 mb-10">Step 0{i + 1}</div>
                <h3 className="text-4xl mb-6 font-display font-bold leading-tight">{step.title}</h3>
                <p className="text-lg leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${i === 2 ? 'border-white' : 'border-white/20'} font-bold`}>
                  {i + 1}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Decorative puzzle connections (SVG paths or just divs) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
             {/* We can add subtle connection lines here if desired */}
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 text-center flex flex-col items-center"
        >
          <div className="w-px h-20 bg-accent/20 mb-8" />
          <div className="text-xs font-black uppercase tracking-[0.5em] text-accent">System Fully Assembled</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute top-1/2 left-1/4 hidden xl:block"
        >
           <Annotation delay={1} rotate={-15}>
             Built for speed! 🏎️
           </Annotation>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="absolute bottom-1/4 right-1/4 hidden xl:block"
        >
           <Annotation delay={1.5} rotate={10}>
             Pure digital magic ✨
           </Annotation>
        </motion.div>
      </div>
    </section>
  );
}
