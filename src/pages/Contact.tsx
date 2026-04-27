import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Hero Split */}
      <section className="grid grid-cols-1 md:grid-cols-12 border-b-[0.5px] border-outline-variant">
        <div className="col-span-12 md:col-span-7 border-r-[0.5px] border-outline-variant relative h-[600px] overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
            alt="Interior"
            className="w-full h-full object-cover grayscale brightness-105 group-hover:scale-105 transition-transform duration-[3000ms]"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-background/40 to-transparent">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-[80px] md:text-[120px] text-stone-900 italic leading-[0.8] mb-4"
            >
              Inquiry
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-display text-[80px] md:text-[120px] text-stone-900 italic leading-[0.8]"
            >
              & Dialogue
            </motion.h2>
          </div>
        </div>
        <div className="col-span-12 md:col-span-5 flex flex-col justify-center p-12 md:p-20 bg-white/20 backdrop-blur-sm">
          <div className="max-w-md">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-[0.3em] block mb-8">
              Establish Connection
            </span>
            <p className="font-display italic text-3xl text-stone-700 leading-snug mb-16">
              For curation inquiries, collaboration proposals, or a simple exchange of sentiments. Reach out and let us begin a quiet study.
            </p>
            <div className="space-y-8">
              <a href="#" className="group flex items-center justify-between py-6 border-b-[0.5px] border-stone-200 hover:border-stone-900 transition-all">
                <span className="font-display italic text-2xl text-stone-800">Instagram</span>
                <ArrowUpRight size={20} className="text-stone-400 group-hover:text-stone-900 transition-all" />
              </a>
              <a href="#" className="group flex items-center justify-between py-6 border-b-[0.5px] border-stone-200 hover:border-stone-900 transition-all">
                <span className="font-display italic text-2xl text-stone-800">Are.na</span>
                <ArrowUpRight size={20} className="text-stone-400 group-hover:text-stone-900 transition-all" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="grid grid-cols-1 md:grid-cols-12">
        <div className="col-span-12 md:col-span-5 p-12 md:p-20 border-r-[0.5px] border-outline-variant bg-stone-50/50">
          <div className="mb-20">
            <span className="font-sans text-[10px] text-stone-400 uppercase tracking-[0.3em] block mb-6">Office Hours</span>
            <p className="font-display italic text-3xl text-stone-700 leading-tight">
              Monday — Friday<br />
              10:00 — 17:00 GMT
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden grayscale brightness-105 border-[0.5px] border-outline-variant p-1 bg-white">
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2000&auto=format&fit=crop"
              alt="Vibe"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="col-span-12 md:col-span-7 bg-white p-12 md:p-24 flex flex-col justify-between">
          <form className="space-y-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
              <div className="flex flex-col gap-4">
                <label className="font-display italic text-xl text-stone-400">Your Name</label>
                <input
                  type="text"
                  placeholder="Who is speaking?"
                  className="bg-transparent border-0 border-b-[0.5px] border-stone-200 py-4 px-0 font-sans text-lg placeholder:text-stone-200 focus:ring-0 focus:border-stone-900 transition-all"
                />
              </div>
              <div className="flex flex-col gap-4">
                <label className="font-display italic text-xl text-stone-400">Digital Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="bg-transparent border-0 border-b-[0.5px] border-stone-200 py-4 px-0 font-sans text-lg placeholder:text-stone-200 focus:ring-0 focus:border-stone-900 transition-all"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <label className="font-display italic text-xl text-stone-400">Subject of Study</label>
              <select className="bg-transparent border-0 border-b-[0.5px] border-stone-200 py-4 px-0 font-sans text-lg focus:ring-0 focus:border-stone-900 transition-all appearance-none cursor-pointer">
                <option>A General Inquiry</option>
                <option>Curation Collaboration</option>
                <option>Editorial Submission</option>
                <option>Press & Media</option>
              </select>
            </div>
            <div className="flex flex-col gap-4">
              <label className="font-display italic text-xl text-stone-400">Your Message</label>
              <textarea
                placeholder="Share your thoughts with us..."
                rows={5}
                className="bg-transparent border-0 border-b-[0.5px] border-stone-200 py-4 px-0 font-sans text-lg placeholder:text-stone-200 focus:ring-0 focus:border-stone-900 transition-all resize-none"
              ></textarea>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-8">
              <div className="flex items-center gap-4 group cursor-pointer">
                <input
                  type="checkbox"
                  id="newsletter"
                  className="w-4 h-4 rounded-none border-stone-200 text-stone-900 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <label htmlFor="newsletter" className="font-sans text-[10px] text-stone-400 uppercase tracking-widest cursor-pointer group-hover:text-stone-900 transition-colors">
                  Keep me in the loop
                </label>
              </div>
              <button
                type="submit"
                className="group flex items-center gap-8 py-5 px-12 bg-stone-900 text-stone-50 rounded-full hover:bg-stone-800 transition-all active:scale-95"
              >
                <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-medium">Send Dialogue</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
          
          <div className="mt-32 pt-16 border-t-[0.5px] border-stone-100 flex justify-between items-end">
            <div className="max-w-[200px]">
              <span className="font-sans text-[10px] text-stone-300 uppercase tracking-widest block mb-3">Location</span>
              <p className="font-display italic text-xl text-stone-500">London / Paris / Remote</p>
            </div>
            <div className="text-[80px] font-display italic text-stone-100/50 select-none">Studio</div>
          </div>
        </div>
      </section>
    </div>
  );
}
