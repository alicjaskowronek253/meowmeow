import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    id: "001",
    title: "Silk Organza Layer",
    category: "Ethos Collection",
    price: "$450",
    img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "002",
    title: "Raw Linen Trousers",
    category: "Material Study",
    price: "$320",
    img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "003",
    title: "Archival Wool Coat",
    category: "Vintage Remnant",
    price: "$890",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "004",
    title: "Sheer Veil Blouse",
    category: "Shadow Series",
    price: "$280",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Collections() {
  return (
    <div className="pt-32 pb-48 px-6 md:px-12 bg-background">
      <header className="max-w-4xl mb-32">
        <span className="font-sans text-[10px] text-stone-400 uppercase tracking-[0.4em] block mb-6">Storefront / Service</span>
        <h1 className="font-display text-7xl md:text-8xl italic text-stone-900 leading-none tracking-tighter mb-10">
          The <span className="text-stone-300">Curated</span> <br /> Selection.
        </h1>
        <p className="font-sans text-stone-500 text-lg md:text-xl italic max-w-xl leading-relaxed">
          Each piece is a dialogue between craftsmanship and the ephemeral. Our services include bespoke curation and archival sourcing for the discerning collector.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 structured-grid">
        {collections.map((item) => (
          <motion.article 
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="structured-cell group bg-white flex flex-col"
          >
            <div className="aspect-[3/4] overflow-hidden grayscale brightness-105 group-hover:brightness-100 transition-all duration-700">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
              />
            </div>
            <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-sans text-[9px] text-stone-400 uppercase tracking-widest">{item.category}</span>
                  <span className="font-sans text-[9px] text-stone-300 uppercase tracking-widest">#{item.id}</span>
                </div>
                <h3 className="font-display text-2xl italic text-stone-900">{item.title}</h3>
              </div>
              <div className="flex justify-between items-end border-t-[0.5px] border-stone-100 pt-6">
                <p className="font-display italic text-xl text-stone-700">{item.price}</p>
                <button className="flex items-center gap-2 group/btn">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 group-hover/btn:text-stone-900 transition-colors">Inquire</span>
                  <ArrowUpRight size={14} className="text-stone-300 group-hover/btn:text-stone-900 transition-all" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <section className="mt-48 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square overflow-hidden border-[0.5px] border-stone-200 p-1 bg-white">
           <img
            src="https://images.unsplash.com/photo-1445205170230-053b830c6039?q=80&w=2000&auto=format&fit=crop"
            alt="Curation Service"
            className="w-full h-full object-cover grayscale brightness-105"
          />
          <div className="absolute top-10 left-10 text-white font-display italic text-5xl opacity-40">Service 01</div>
        </div>
        <div className="space-y-10 p-12">
           <span className="font-sans text-[10px] text-stone-400 uppercase tracking-[0.4em] block">Our Bespoke Service</span>
           <h2 className="font-display text-5xl text-stone-900 italic leading-tight">Private Curation & Archival Sourcing</h2>
           <p className="font-sans text-stone-500 text-lg font-light leading-relaxed italic">
             Beyond our permanent collection, we offer a dedicated service for identifying specific vintage remnants or commissioned pieces. We work with family mills and private collectors across Europe to realize your specific aesthetic vision.
           </p>
           <button className="font-sans text-[10px] uppercase tracking-[0.4em] text-stone-900 border-b-[0.5px] border-stone-900 pb-3 hover:text-stone-400 hover:border-stone-400 transition-all">
             Start a Dialogue
           </button>
        </div>
      </section>
    </div>
  );
}
