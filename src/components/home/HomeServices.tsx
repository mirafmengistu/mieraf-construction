import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { homeServicesData } from '../../data/services';
import { SectionHeader } from '../common/SectionHeader';
import { IconMapper } from '../common/IconMapper';
import type { Page } from '../../types';

interface HomeServicesProps {
  setPage: (p: Page) => void;
}

export const HomeServices = ({ setPage }: HomeServicesProps) => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeader badge="Our Expertise" title="Specialized Construction Services" />
      
      <div className="grid md:grid-cols-3 gap-8">
        {homeServicesData.map((service, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} transition={{ delay: i * 0.2 }}
            className="group relative bg-white border border-slate/10 overflow-hidden hover-lift shadow-sm">
            <div className="h-48 overflow-hidden">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                referrerPolicy="no-referrer" />
            </div>
            <div className="p-8">
              <div className="text-orange mb-6">
                <IconMapper name={service.icon} className="w-10 h-10" />
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-slate leading-relaxed mb-6">{service.description}</p>
              <button onClick={() => { setPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 text-navy font-bold hover:text-orange transition-colors">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <button onClick={() => { setPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="bg-navy hover:bg-navy/90 text-white font-bold py-4 px-10 rounded-sm transition-all transform hover:scale-105">
          View All Services
        </button>
      </div>
    </div>
  </section>
);