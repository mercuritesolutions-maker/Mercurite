import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Phone, MessageSquare, CheckCircle, Smartphone } from "lucide-react";
import Magnetic from "./Magnetic";
import Annotation from "./Annotation";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, integrate Resend here
  };

  return (
    <section id="contact" className="py-32 bg-white px-6">
      <div className="container max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-24 relative">
          
          <div className="lg:w-1/2 relative">
            <h2 className="text-6xl md:text-8xl mb-8">Ready to build something <span className="italic">cool?</span></h2>
            <p className="text-2xl text-ink/60 font-light mb-16 leading-relaxed">
              Enough reading. Let's start building the system of your dreams. No corporate BS, just results.
            </p>

            <Annotation className="-top-10 left-0" delay={0.3} rotate={-5}>
              Let's talk! 👋
            </Annotation>

            <div className="space-y-12">
              <div className="flex gap-6 group cursor-pointer lg:hover:translate-x-2 transition-transform">
                <div className="w-16 h-16 bg-accent-soft text-accent rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-ink/30 mb-1">Fast Response</div>
                  <div className="text-2xl font-bold">+63 900 000 0000</div>
                </div>
              </div>

              <div className="flex gap-6 group cursor-pointer lg:hover:translate-x-2 transition-transform">
                <div className="w-16 h-16 bg-surface text-ink rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-ink group-hover:text-white transition-all">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-ink/30 mb-1">Email us</div>
                  <div className="text-2xl font-bold">hello@mercurite.systems</div>
                </div>
              </div>
            </div>
            
            <div className="mt-20 flex gap-4">
              <Magnetic strength={0.2}>
                <button className="bg-ink text-white px-10 py-5 rounded-full text-lg font-black uppercase tracking-widest flex items-center gap-3 hover:bg-accent transition-all shadow-xl shadow-ink/10">
                  Book a Call
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="lg:w-1/2">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="bg-bg p-12 rounded-[40px] border border-border shadow-2xl space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-ink/40 ml-1">Who are you?</label>
                      <input 
                        required 
                        className="w-full bg-white border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors font-medium" 
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-ink/40 ml-1">Where can we email you?</label>
                      <input 
                        required 
                        type="email" 
                        className="w-full bg-white border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors font-medium" 
                        placeholder="john@business.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-ink/40 ml-1">What's your business vibe?</label>
                    <select className="w-full bg-white border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors font-medium appearance-none">
                      <option>SaaS / Tech (The Smart Stuff)</option>
                      <option>E-commerce (The Selling Stuff)</option>
                      <option>Real Estate (The House Stuff)</option>
                      <option>Other Service Business (Other Stuff)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-ink/40 ml-1">What are we building?</label>
                    <textarea 
                      required 
                      rows={4}
                      className="w-full bg-white border border-border rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors font-medium resize-none" 
                      placeholder="Tell us about the dream system..."
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-accent text-white py-6 rounded-2xl font-black uppercase tracking-widest text-xl flex items-center justify-center gap-4 hover:bg-ink transition-all group"
                  >
                    Send it! 🚀
                    <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-bg p-20 rounded-[40px] border border-border shadow-2xl flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-10 text-white shadow-xl shadow-accent/20">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="text-5xl mb-6 tracking-tight">System Initiated.</h3>
                  <p className="text-xl text-ink/60 font-medium">
                    We've received your request. Our strategy team will reach out within 24 hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-12 text-accent font-bold uppercase tracking-widest flex items-center gap-2 hover:opacity-70"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
