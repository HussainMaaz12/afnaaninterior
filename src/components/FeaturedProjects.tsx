import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  { id: 1, title: 'The Sapphire Residence', category: 'Living Room', image: '/images/hero.png' },
  { id: 2, title: 'Modern Minimalist Haven', category: 'Bedroom', image: '/images/bedroom.png' },
  { id: 3, title: 'Culinary Masterpiece', category: 'Kitchen', image: '/images/kitchen.png' },
  { id: 4, title: 'Executive Penthouse', category: 'Living Room', image: '/images/after.png' },
  { id: 5, title: 'Tranquil Retreat', category: 'Bedroom', image: '/images/bedroom.png' },
  { id: 6, title: 'Urban Loft Kitchen', category: 'Kitchen', image: '/images/kitchen.png' },
];

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen'];

export default function FeaturedProjects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

  return (
    <section className="py-24 bg-white" id="projects">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Featured Projects</h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-brand-dark text-white shadow-lg' : 'bg-brand-bg text-brand-dark hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden cursor-pointer aspect-[4/5] shadow-sm hover:shadow-2xl"
              >
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium mb-3 border border-white/20">
                    {project.category}
                  </span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    <div className="w-10 h-10 rounded-full bg-white text-brand-dark flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 shadow-xl">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="text-center mt-16">
          <a href="#projects" className="inline-flex items-center px-8 py-4 border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white rounded-full font-medium transition-all hover:-translate-y-1">
            View Complete Portfolio <ArrowUpRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
