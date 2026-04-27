import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Journal() {
  const posts = [
    {
      title: "the linen study",
      desc: "Exploring the structural integrity of natural fibers in motion.",
      img: "https://images.unsplash.com/photo-1473187983305-f6150658ad3c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "morning in marais",
      desc: "Notes on the particular light of an October Tuesday in Paris.",
      img: "https://images.unsplash.com/photo-1549492423-4002e9973fbf?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "timeless echoes",
      desc: "A curation of artifacts that hold the weight of time and memory.",
      img: "https://images.unsplash.com/photo-1472586662442-3eec04b9dbda?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-12 min-h-[85vh] border-b-[0.5px] border-outline-variant">
        <div className="md:col-span-7 border-r-[0.5px] border-outline-variant relative overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Journal"
            className="w-full h-full object-cover grayscale brightness-105 transition-transform duration-[3000ms] group-hover:scale-105"
          />
          <div className="absolute bottom-12 left-12">
            <span className="font-sans text-[10px] text-white/60 uppercase tracking-[0.3em]">01 / COLLECTION</span>
          </div>
        </div>
        <div className="md:col-span-5 flex flex-col justify-between p-12 md:p-24 bg-stone-50/50 backdrop-blur-sm">
          <div className="space-y-16">
            <div className="inline-block px-4 py-2 border-[0.5px] border-stone-300 font-sans text-[9px] text-stone-400 tracking-widest">
              NEW RELEASE
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="font-display text-8xl md:text-[140px] italic leading-[0.8] tracking-tighter text-stone-900 lowercase -ml-1 md:-ml-4"
            >
              shadow <br />
              <span className="ml-16 md:ml-32">whispers</span>
            </motion.h1>
            <p className="font-sans text-stone-500 text-lg leading-relaxed italic max-w-xs">
              Autumn is a time of comfort, elegance, and vibrant colors. Our collection captures the essence of the season through ethereal textures and silent silhouettes.
            </p>
          </div>
          <div className="pt-16">
            <button className="group flex items-center gap-6 pb-2 border-b-[0.5px] border-stone-900">
              <span className="font-sans text-[10px] uppercase tracking-widest text-stone-900">Explore Collection</span>
              <ArrowRight size={16} className="text-stone-900 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b-[0.5px] border-outline-variant">
        {posts.map((post, idx) => (
          <article key={idx} className={`p-12 md:p-16 flex flex-col space-y-10 group bg-white ${idx !== 2 ? 'border-b-[0.5px] md:border-b-0 md:border-r-[0.5px] border-outline-variant' : ''}`}>
            <div className="aspect-[3/4] overflow-hidden grayscale brightness-105">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="space-y-4">
              <h3 className="font-display italic text-4xl text-stone-900 lowercase">{post.title}</h3>
              <p className="font-sans text-stone-500 text-base leading-relaxed italic">{post.desc}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Newsletter */}
      <section className="py-48 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
           <div className="w-full h-full bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
        <div className="max-w-xl mx-auto text-center space-y-16 relative z-10">
          <h2 className="font-display text-7xl italic lowercase text-stone-900 tracking-tighter">join the journal</h2>
          <p className="font-sans text-stone-500 text-lg leading-relaxed italic">
            Receive our monthly curation of visual poetry, exclusive archives, and quiet reflections directly to your inbox.
          </p>
          <form className="space-y-12 w-full">
            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="w-full bg-transparent border-b-[0.5px] border-stone-200 py-6 font-sans text-[11px] text-center tracking-[0.3em] uppercase focus:ring-0 focus:border-stone-900 placeholder:text-stone-300 transition-all"
            />
            <button className="font-sans text-[10px] uppercase tracking-[0.4em] px-16 py-5 border-[0.5px] border-stone-900 font-medium hover:bg-stone-900 hover:text-white transition-all duration-700">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
