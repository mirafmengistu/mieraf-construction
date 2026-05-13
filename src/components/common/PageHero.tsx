import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  bgImage: string;
  breadcrumb: string;
}

export const PageHero = ({ title, subtitle, bgImage, breadcrumb }: PageHeroProps) => (
  <section className="relative pt-40 pb-24 flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={bgImage} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-navy/80" />
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="flex items-center gap-2 text-white/50 text-sm mb-6">
          <span>Home</span><ChevronRight className="w-4 h-4" /><span className="text-orange">{breadcrumb}</span>
        </div>
        <h1 className="text-5xl md:text-7xl text-white leading-tight mb-4">{title}</h1>
        {subtitle && <p className="text-xl text-white/60 max-w-xl">{subtitle}</p>}
      </motion.div>
    </div>
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-16 fill-white">
        <path d="M0,60 L1440,0 L1440,60 Z" />
      </svg>
    </div>
  </section>
);