import { motion } from "motion/react";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 border-b-[0.5px] border-outline-variant mx-6 md:mx-12">
        <div className="md:col-span-7 border-r-[0.5px] border-outline-variant">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Editorial"
            className="w-full h-[700px] object-cover grayscale brightness-105"
          />
        </div>
        <div className="md:col-span-5 flex flex-col justify-between p-12 md:p-20 bg-white">
          <div className="space-y-8">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400 block">About The Studio</span>
            <h1 className="font-display text-6xl md:text-8xl italic leading-[0.9] text-stone-900">
              A curation of <span className="text-stone-300">unspoken rhythms</span> and tactile memories.
            </h1>
          </div>
          <div className="mt-auto space-y-12">
            <p className="font-sans text-stone-500 text-lg max-w-sm italic leading-relaxed">
              meow meow is not a destination. It is the study of moments that linger between the seams of high-fashion and daily devotion.
            </p>
            <div className="text-7xl font-display italic text-stone-100/50 select-none">Shadow</div>
          </div>
        </div>
      </section>

      {/* Ethos Section */}
      <section className="max-w-[1440px] mx-auto mt-24 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 border-[0.5px] border-outline-variant">
          <div className="p-12 md:p-24 space-y-12 bg-stone-50/50 flex flex-col justify-center border-r-[0.5px] border-outline-variant">
            <div className="space-y-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400 block">Part I</span>
              <h2 className="font-display italic text-4xl text-stone-900">The Cool Girl Ethos</h2>
            </div>
            <div className="space-y-8 font-sans text-stone-600 max-w-md text-lg font-light leading-relaxed italic">
              <p>She is defined by her absence. In a world of loud declarations, she finds power in the pause. The 'Cool Girl' we envision is not a stereotype, but a state of presence.</p>
              <p>She values the weight of a vintage wool coat, the yellowing pages of an art book, and the silence of a morning commute. She doesn't shop; she collects. She doesn't follow; she remembers.</p>
            </div>
            <div className="pt-8">
              <a href="#" className="font-sans text-[10px] uppercase tracking-widest border-b-[0.5px] border-stone-900 pb-3 hover:text-stone-500 hover:border-stone-500 transition-all">
                Explore the Archive
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2">
            <div className="border-r-[0.5px] border-outline-variant">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop"
                alt="Ethos 1"
                className="w-full h-full object-cover grayscale brightness-95"
              />
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop"
                alt="Ethos 2"
                className="w-full h-full object-cover grayscale brightness-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Materiality Section */}
      <section className="max-w-[1440px] mx-auto mt-24 mb-48 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 border-[0.5px] border-outline-variant">
          <div className="p-12 md:p-16 border-r-[0.5px] border-outline-variant flex flex-col justify-center">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-stone-400 block mb-8">Part II</span>
            <h2 className="font-display italic text-4xl text-stone-900 leading-tight mb-12">Intentional Materiality</h2>
            <div className="space-y-16">
              {[
                {
                  num: "01 / Ethical Sourcing",
                  desc: "Traceable fibers from family-owned mills in Northern Italy, ensuring quality that transcends seasons."
                },
                {
                  num: "02 / Deadstock Curation",
                  desc: "Bespoke selections from archival fabrics, preventing waste through thoughtful design and limited runs."
                },
                {
                  num: "03 / Tactile Longevity",
                  desc: "Garments designed to soften with age, recording the wearer's history and becoming personal heirlooms."
                }
              ].map((item) => (
                <div key={item.num} className="space-y-3">
                  <span className="font-display italic text-xl text-stone-300 block">{item.num}</span>
                  <p className="font-sans text-stone-500 italic leading-relaxed text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 relative h-[800px] overflow-hidden">
             <img
                src="https://images.unsplash.com/photo-1490133068214-332a67bc1e81?q=80&w=2000&auto=format&fit=crop"
                alt="Materiality"
                className="w-full h-full object-cover grayscale brightness-110 contrast-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-background/40 to-transparent">
                  <span className="text-black/10 font-display italic text-[120px] leading-none uppercase tracking-widest select-none">Timeless</span>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
}
