import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Filter } from 'lucide-react';
import { bikes, categories } from '../data/bikes';

gsap.registerPlugin(ScrollTrigger);

export default function Catalogue() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredBikes =
    activeCategory === 'All'
      ? bikes
      : bikes.filter((bike) => bike.category === activeCategory);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.bike-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.1,
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <main className="pt-32 pb-20 px-6 lg:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
            2024 Collection
          </p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            THE COLLECTION
          </h1>
          <p className="text-white/50 max-w-xl">
            Six masterpieces. Each one engineered for a specific purpose, 
            unified by our obsession with perfection.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'bg-white text-veloce-black border-white'
                    : 'bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredBikes.map((bike) => (
              <motion.div
                key={bike.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="bike-card group"
              >
                <Link to={`/details/${bike.id}`} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-veloce-gray mb-6">
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-veloce-black via-transparent to-transparent opacity-60" />
                    
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] tracking-[0.3em] uppercase bg-white/10 backdrop-blur-sm px-3 py-1">
                        {bike.category}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-end justify-between">
                        <div>
                          <h3 className="text-2xl font-bold mb-1 group-hover:text-veloce-accent transition-colors duration-300">
                            {bike.name}
                          </h3>
                          <p className="text-sm text-white/50">{bike.tagline}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      {bike.colors.map((color) => (
                        <div
                          key={color}
                          className="w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <span className="text-lg font-medium">
                      ${bike.price.toLocaleString()}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
