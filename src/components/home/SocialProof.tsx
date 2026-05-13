import { motion } from 'motion/react';
import { trustLogos } from '../../constants/navigation';

export const SocialProof = () => (
  <section className="py-16 bg-navy border-y border-white/5 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
      <span className="text-white/40 text-xs font-bold uppercase tracking-[0.3em]">Trusted by Industry Leaders</span>
    </div>
    <div className="flex overflow-hidden">
      <motion.div animate={{ x: [0, -1200] }} transition={{ repeat: Infinity, duration: 30, ease: 'linear' }} 
        className="flex gap-20 items-center whitespace-nowrap">
        {[...trustLogos, ...trustLogos, ...trustLogos].map((logo, i) => (
          <div key={i} className="text-white/20 text-4xl font-display font-black italic uppercase tracking-tighter">
            {logo}
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);