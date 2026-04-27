import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh] border-b-[0.5px] border-outline-variant">
        <div className="relative overflow-hidden border-r-[0.5px] border-outline-variant group">
          <img
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop"
            alt="Shadow"
            className="w-full h-full object-cover filtering-grayscale brightness-105 transition-transform duration-[2000ms] group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center p-12 md:p-24 bg-white/30 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md"
          >
            <span className="font-sans text-[10px] text-stone-400 mb-6 block uppercase tracking-[0.3em]">
              Series No. 04
            </span>
            <h1 className="font-whimsical text-7xl md:text-9xl text-stone-900 mb-4 leading-none">
              Shadow
            </h1>
            <h2 className="font-display text-3xl md:text-4xl text-stone-800 italic mb-8">
              Ephemeral Textures
            </h2>
            <p className="text-stone-600 font-light leading-relaxed text-lg italic max-w-sm">
              Autumn is a time of comfort, elegance, and vibrant colors. Our collection captures the essence of the season through a tactile exploration of transparency.
            </p>
            <div className="mt-12 flex items-center gap-4">
              <span className="h-[0.5px] w-16 bg-stone-300"></span>
              <span className="font-sans text-[10px] text-stone-400 tracking-widest">EST. 2024</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Product Grid */}
      <section className="structured-grid grid grid-cols-1 md:grid-cols-12">
        {/* Organza Haze */}
        <article className="md:col-span-8 structured-cell group bg-white/50">
          <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="aspect-[4/5] md:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000&auto=format&fit=crop"
                alt="Base"
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="p-12 md:p-16 flex flex-col justify-between border-l-[0.5px] border-outline-variant">
              <div>
                <h3 className="font-whimsical text-5xl text-stone-900 mb-2">Base</h3>
                <p className="font-display italic text-2xl text-stone-800 uppercase tracking-tighter">Organza Haze</p>
                <p className="font-sans text-[10px] text-stone-400 uppercase mt-4 tracking-[0.2em]">Translucent Layers / 001</p>
              </div>
              <div className="mt-8">
                <p className="text-stone-500 font-light leading-relaxed mb-6 max-w-xs italic">
                  A study in weightlessness and structure. Hand-finished edges.
                </p>
                <p className="font-display italic text-3xl text-stone-900">$420</p>
              </div>
            </div>
          </div>
        </article>

        {/* Timeless / Textile Sourcing */}
        <article className="md:col-span-4 structured-cell group bg-white flex flex-col">
          <div className="p-12 border-b-[0.5px] border-outline-variant">
            <h3 className="font-whimsical text-4xl text-stone-900">Timeless</h3>
          </div>
          <div className="flex-1 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop"
              alt="Timeless"
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="p-12">
            <h3 className="font-display italic text-2xl text-stone-800 uppercase tracking-tighter">Textile Sourcing</h3>
            <p className="font-sans text-[10px] text-stone-400 uppercase mt-1 tracking-widest">Raw Material Study</p>
            <div className="mt-6 flex justify-between items-baseline">
              <p className="font-display italic text-xl text-stone-900">$185</p>
              <button className="text-[10px] uppercase tracking-widest text-stone-400 border-b-[0.5px] border-stone-400 pb-1 hover:text-stone-900 hover:border-stone-900 transition-all">
                Details
              </button>
            </div>
          </div>
        </article>

        {/* Draped Memory */}
        <article className="md:col-span-5 structured-cell group bg-stone-50">
          <div className="aspect-square overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop"
              alt="Draped"
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="p-12 flex justify-between items-end">
            <div>
              <h3 className="font-display italic text-2xl text-stone-800 uppercase tracking-tighter">Draped Memory</h3>
              <p className="font-display italic text-xl text-stone-500 mt-2">$560</p>
            </div>
            <a href="#" className="font-sans text-[10px] text-stone-400 border-b-[0.5px] border-stone-400 pb-1 uppercase tracking-widest hover:text-stone-900 hover:border-stone-900 transition-all">
              Inquiry
            </a>
          </div>
        </article>

        {/* Vintage Remnant */}
        <article className="md:col-span-7 structured-cell group">
          <div className="grid grid-cols-1 md:grid-cols-5 h-full">
            <div className="md:col-span-3 aspect-video md:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
                alt="Vintage"
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="md:col-span-2 p-12 bg-white flex flex-col justify-center border-l-[0.5px] border-outline-variant">
              <span className="font-whimsical text-4xl text-stone-400 mb-6 italic">Archival</span>
              <h3 className="font-display italic text-2xl text-stone-800 uppercase tracking-tighter mb-4">Vintage Remnant</h3>
              <p className="text-stone-500 font-light text-sm leading-relaxed mb-8 italic">
                Hand-restored lace sourced from a private archive in Lyon. Every piece carries the patina of time.
              </p>
              <p className="font-display italic text-3xl text-stone-900">$890</p>
            </div>
          </div>
        </article>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-6 bg-surface-container-low text-center relative overflow-hidden">
        <div className="absolute inset-0 flex justify-center items-center opacity-20 pointer-events-none">
          <div className="w-[600px] h-[600px] bg-stone-300 rounded-full blur-[120px]"></div>
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="w-10 h-10 border-[0.5px] border-stone-200 mx-auto mb-16 flex items-center justify-center rotate-45">
            <div className="w-1.5 h-1.5 bg-stone-300 rounded-full"></div>
          </div>
          <h2 className="font-whimsical text-6xl md:text-8xl text-stone-900 mb-10 leading-tight">
            A Quiet Conversation
          </h2>
          <p className="text-stone-500 font-light text-xl leading-relaxed italic mb-12">
            meow meow is more than a storefront; it is a repository of aesthetic values. Each addition to the collection is chosen for its ability to evoke a specific, quiet sentiment.
          </p>
          <button className="font-sans text-[10px] uppercase tracking-[0.4em] text-stone-900 border-b-[0.5px] border-stone-900 pb-3 hover:text-stone-400 hover:border-stone-400 transition-all">
            Explore the Diary
          </button>
        </div>
      </section>
    </div>
  );
}
