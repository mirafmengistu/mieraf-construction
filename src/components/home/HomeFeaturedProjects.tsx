import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { featuredProjectsData } from '../../data/projects';
import type { Page } from '../../types';

interface HomeFeaturedProjectsProps {
  setPage: (p: Page) => void;
}

export const HomeFeaturedProjects = ({ setPage }: HomeFeaturedProjectsProps) => (
  <section className="py-24 bg-slate/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-orange font-bold uppercase tracking-widest text-sm">Featured Work</span>
          <h2 className="text-4xl md:text-5xl mt-4">Landmark Projects</h2>
        </div>
        <button onClick={() => { setPage('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="inline-flex items-center gap-2 text-navy font-bold hover:text-orange transition-colors">
          View All Projects <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredProjectsData.map((project, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="group relative aspect-[4/3] overflow-hidden bg-navy">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
              referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
              <span className="text-orange text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
              <h4 className="text-white text-2xl font-display">{project.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);