import { motion } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

const projects = [
  {
    title: "EcoSphere App",
    category: "The Smart Stuff",
    image: "https://picsum.photos/seed/ecosphere/1200/800",
    problem: "People were getting lost in a messy app. 40% of them just gave up. Yikes.",
    solution: "We deleted the clutter and built a system that's actually easy to use. Like, really easy.",
    result: "Churn dropped by 65%. People actually like it now! 🥳"
  },
  {
    title: "Aura Store",
    category: "The Selling Stuff",
    image: "https://picsum.photos/seed/aura/1200/800",
    problem: "Their site used to crash every time they had a big sale. Not great for business.",
    solution: "We built a super-stable e-commerce system that handles traffic like a boss.",
    result: "$2M revenue in one day & zero crashes. Smooth sailing. 🏎️"
  },
  {
    title: "Nexus Booking",
    category: "The Helpful Stuff",
    image: "https://picsum.photos/seed/nexus/1200/800",
    problem: "The team was wasting 20 hours a week just clicking around their calendar.",
    solution: "We built a robot (well, a system) that does the scheduling for them.",
    result: "They saved 18 hours a week. More time for coffee! ☕"
  }
];

export default function Portfolio() {
  return (
    <section id="work" className="py-32 bg-ink text-white overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6 relative">
        <div className="mb-24 relative">
          <h2 className="text-6xl md:text-9xl mb-8">The <span className="italic block md:inline">Goods</span></h2>
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <p className="text-2xl text-white/60 max-w-2xl font-light">
              We don't just build sites; we build success stories. Here are a few times we helped businesses win big.
            </p>
            <button className="flex items-center gap-3 text-lg font-black uppercase tracking-widest group border-b-2 border-white/20 pb-2 hover:border-white transition-colors">
              The Full List
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
          <Annotation className="-top-12 right-20" delay={0.4} rotate={10}>
            Look at these! 👀
          </Annotation>
        </div>

        <div className="space-y-48">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 lg:items-center`}
            >
              <div className="flex-1 group relative overflow-hidden rounded-[32px]">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/0 transition-colors duration-500" />
                <div className="absolute top-8 left-8">
                  <div className="bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/20">
                    {project.category}
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center">
                <div className="text-xs font-black uppercase tracking-[0.3em] text-white/30 mb-6">Case Study 0{index + 1}</div>
                <h3 className="text-5xl md:text-7xl mb-12 tracking-tight">{project.title}</h3>
                
                <div className="space-y-8 mb-12">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-accent uppercase tracking-widest">Problem</div>
                    <p className="text-xl text-white/80 font-medium leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-accent uppercase tracking-widest">Solution</div>
                    <p className="text-xl text-white/80 font-medium leading-relaxed">{project.solution}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-accent uppercase tracking-widest">Result</div>
                    <p className="text-3xl font-display font-medium text-white italic">{project.result}</p>
                  </div>
                </div>

                <div className="pt-4">
                  <Magnetic strength={0.2}>
                    <button className="self-start flex items-center gap-2 font-black uppercase tracking-widest px-8 py-4 bg-white text-ink rounded-full hover:bg-accent hover:text-white transition-all transform active:scale-95 group shadow-lg shadow-white/5">
                      View Report
                      <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                    </button>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
