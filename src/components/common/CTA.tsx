import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import type { Page } from '../../types';

interface CTAProps {
  setPage: (p: Page) => void;
}

export const CTA = ({ setPage }: CTAProps) => (
  <section className="py-24 bg-orange">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-4xl md:text-5xl text-navy mb-6">Ready to Start Your Project?</h2>
        <p className="text-navy/70 text-lg mb-10 max-w-xl mx-auto">Contact us today for a free consultation and project estimate.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button onClick={() => { setPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="bg-navy hover:bg-navy/90 text-white font-bold py-4 px-10 rounded-sm transition-all transform hover:scale-105 flex items-center gap-2">
            Get a Free Quote <ArrowRight className="w-5 h-5" />
          </button>
          <a href="tel:+15551234567" className="bg-transparent hover:bg-navy/10 text-navy border-2 border-navy font-bold py-4 px-10 rounded-sm transition-all flex items-center gap-2">
            <Phone className="w-5 h-5" /> Call Us Now
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);