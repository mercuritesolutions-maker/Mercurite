import { motion } from "motion/react";
import { Globe2 } from "lucide-react";

const regions = [
  { name: "United States", code: "US" },
  { name: "Australia", code: "AU" },
  { name: "United Kingdom", code: "UK" },
  { name: "South East Asia", code: "SEA" }
];

export default function GlobalFootprint() {
  return (
    <section className="py-32 bg-bg overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-10 border border-border"
          >
            <Globe2 className="w-10 h-10 text-accent" />
          </motion.div>

          <h2 className="text-5xl md:text-7xl mb-6 max-w-4xl tracking-tight">
            Built in the <span className="text-accent italic">Philippines.</span> <br />
            Serving clients globally.
          </h2>
          
          <p className="text-xl text-ink/50 max-w-2xl mb-20 font-medium">
            Bridging local engineering excellence with global business standards.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-4xl">
            {regions.map((region, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-20 h-20 rounded-2xl bg-white border border-border flex items-center justify-center text-3xl font-black text-ink/10 group hover:border-accent hover:text-accent transition-all duration-300">
                  {region.code}
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-ink/40">{region.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
