import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  Code2, 
  ShoppingCart, 
  Search, 
  Wrench,
  ChevronRight,
  X,
  Sparkles
} from "lucide-react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

const services = [
  {
    id: "web-dev",
    title: "Websites that Wow",
    icon: Globe,
    description: "We don't do boring. We build digital homes for your brand that make people go 'Wait, how did they do that?'",
    details: "Custom everything. No clunky themes. Just fast, shiny, and super accessible websites that actually reflect your vibe."
  },
  {
    id: "web-apps",
    title: "Smart Web Apps",
    icon: Code2,
    description: "Got a complex idea? We'll turn it into a smooth app that even your grandma could use. Seriously.",
    details: "We handle the brainy stuff—backend, databases, real-time sync—so you can focus on being the boss."
  },
  {
    id: "ecommerce",
    title: "Shops that Sell",
    icon: ShoppingCart,
    description: "Checkout flows so smooth they're dangerous for people's wallets. Built for speed and major sales.",
    details: "Headless commerce, lightning-fast loads, and a shopping experience that feels like a high-end boutique."
  },
  {
    id: "custom-inquiry",
    title: "Lead Machines",
    icon: Search,
    description: "Stop getting spam. Get real customers with smart forms that actually filter out the noise.",
    details: "Intelligent inquiry systems that route leads exactly where they need to go. Automation is your new best friend."
  },
  {
    id: "maintenance",
    title: "System Babysitting",
    icon: Wrench,
    description: "We keep your digital baby safe, fast, and updated so you can actually sleep at night.",
    details: "Security, performance checks, and constant improvements. We're in it for the long haul."
  }
];

export default function Services() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedService = services.find(s => s.id === selectedId);

  return (
    <section id="services" className="py-32 bg-bg px-6 relative overflow-hidden">
      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 relative">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-8xl mb-6">Stuff We’re <span className="text-accent italic">Good At</span></h2>
            <p className="text-xl text-ink/60 font-medium leading-relaxed">
              We don't just build websites. We build the digital backbone of your business. 
              And we make it look cool too.
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs font-black uppercase tracking-[0.2em] text-accent mb-2">Capabilities</div>
            <div className="font-display text-2xl font-bold">Comprehensive Tech Solutions</div>
          </div>
          <Annotation className="-top-10 right-0" delay={0.5} rotate={5}>
            Basically everything! ✨
          </Annotation>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={service.id} className="relative">
              {index === 0 && (
                <Annotation className="-top-8 -left-8" delay={1} rotate={-15}>
                  Our Fave!
                </Annotation>
              )}
              {index === 2 && (
                <Annotation className="-bottom-8 -right-8" delay={1.2} rotate={10}>
                  Cha-ching! 💸
                </Annotation>
              )}
              <Magnetic strength={0.1}>
                <motion.div
                  layoutId={service.id}
                  onClick={() => setSelectedId(service.id)}
                  className="group bg-white p-10 rounded-3xl border border-border interactive cursor-pointer flex flex-col justify-between min-h-[420px] h-full"
                >
                  <div>
                    <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-3xl mb-4 group-hover:text-accent transition-colors font-bold tracking-tight">{service.title}</h3>
                    <p className="text-ink/60 font-medium leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="mt-8 flex items-center gap-2 text-sm font-black uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Magnetic>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm" 
            />
            
            <motion.div
              layoutId={selectedId}
              className="relative w-full max-w-2xl bg-white rounded-[40px] p-10 md:p-20 overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-surface hover:bg-ink hover:text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center mb-10 text-white shadow-xl shadow-accent/20">
                <selectedService.icon className="w-10 h-10" />
              </div>

              <h2 className="text-5xl md:text-6xl mb-8 font-bold tracking-tight">{selectedService.title}</h2>
              <p className="text-2xl text-accent font-bold mb-10 italic font-display">
                "{selectedService.description}"
              </p>
              
              <div className="flex gap-12 items-start">
                <div className="w-1 h-24 bg-accent/20 rounded-full shrink-0 mt-2" />
                <p className="text-xl text-ink/70 leading-relaxed font-medium">
                  {selectedService.details}
                </p>
              </div>

              <div className="mt-16 pt-10 border-t border-border flex justify-between items-center flex-wrap gap-6">
                <Magnetic strength={0.2}>
                  <button className="bg-ink text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-accent transition-all shadow-lg shadow-ink/10">
                    Discuss Project
                  </button>
                </Magnetic>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/30">
                  SYSTEM CODE: {selectedId.toUpperCase().replace('-', '_')}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
