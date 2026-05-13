import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';
import { PageHero } from '../common/PageHero';
import { CTA } from '../common/CTA';
import { Counter } from '../common/Counter';
import { IMGS } from '../../constants/image';
import { projectsData } from '../../data/projects';
import { portfolioStatsData } from '../../data/stats';
import type { Page } from '../../types';

const categories = ['All', 'Civil', 'Commercial', 'Industrial', 'Residential'];

interface PortfolioPageProps {
  setPage: (p: Page) => void;
}

export const PortfolioPage = ({ setPage }: PortfolioPageProps) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filtered = activeFilter === 'All' ? projectsData : projectsData.filter((p) => p.category === activeFilter);
  
  return (
    <div>
      <PageHero title="Our Portfolio" subtitle="A legacy of landmark projects around the world." 
        bgImage={IMGS.portfolio_bg} breadcrumb="Portfolio" />
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 text-sm font-bold rounded-sm transition-all 
                  ${activeFilter === cat ? 'bg-navy text-white' : 'bg-slate/10 text-navy hover:bg-orange hover:text-navy'}`}>
                {cat}
              </button>
            ))}
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div key={project.title} layout initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} 
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative aspect-[4/3] overflow-hidden bg-navy">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                    referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="text-orange text-xs font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                    <h4 className="text-white text-xl font-display mb-2">{project.title}</h4>
                    <div className="flex gap-4 text-white/60 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{project.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{project.year}</span>
                      <span className="text-orange font-bold">{project.value}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="relative py-20" style={{ backgroundImage: `url(${IMGS.p2})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-navy/88" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {portfolioStatsData.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-6xl font-display font-black text-white mb-2">
                  {stat.prefix}<Counter value={stat.value} />{stat.suffix}
                </div>
                <div className="text-orange text-sm font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <CTA setPage={setPage} />
    </div>
  );
};