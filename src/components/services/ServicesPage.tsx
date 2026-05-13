import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '../common/PageHero';
import { CTA } from '../common/CTA';
import { SectionHeader } from '../common/SectionHeader';
import { IconMapper } from '../common/IconMapper';
import { IMGS } from '../../constants/image';
import { servicesData } from '../../data/services';
import { qualityBadges, processSteps } from '../../data/company';
import type { Page } from '../../types';

interface ServicesPageProps {
  setPage: (p: Page) => void;
}

export const ServicesPage = ({ setPage }: ServicesPageProps) => (
  <div>
    <PageHero title="Our Services" subtitle="Comprehensive construction solutions tailored to your needs." 
      bgImage={IMGS.services_bg} breadcrumb="Services" />
    
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Why Asiam Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-orange font-bold uppercase tracking-widest text-sm">Why Asiam</span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-8">Construction Excellence You Can Count On</h2>
            <p className="text-slate text-lg leading-relaxed mb-8">
              With over three decades of experience and more than 500 completed projects, Asiam Construction has earned its reputation 
              as a trusted partner for clients who demand excellence.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {qualityBadges.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate/5 rounded-sm">
                  <div className="text-orange">
                    <IconMapper name={item.icon} className="w-6 h-6" />
                  </div>
                  <span className="font-semibold text-navy text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative">
              <img src={IMGS.about2} alt="Construction work" className="w-full h-auto rounded-sm shadow-2xl" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-6 -left-6 bg-orange p-6 shadow-xl">
                <div className="text-navy text-4xl font-extrabold mb-1">500+</div>
                <div className="text-navy/70 text-xs font-bold uppercase tracking-widest">Projects Completed</div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Services Grid */}
        <SectionHeader badge="What We Build" title="Full-Spectrum Services" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} transition={{ delay: (i % 3) * 0.15 }}
              className="group bg-white border border-slate/10 overflow-hidden hover-lift shadow-sm">
              <div className="relative h-52 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-orange">
                  <IconMapper name={service.icon} className="w-12 h-12" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl mb-4">{service.title}</h3>
                <p className="text-slate leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-navy">
                      <CheckCircle2 className="w-4 h-4 text-orange flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    
    {/* Process Section */}
    <section className="relative py-24" style={{ backgroundImage: `url(${IMGS.about2})`, backgroundSize: 'cover', 
      backgroundAttachment: 'fixed', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-navy/92" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange font-bold uppercase tracking-widest text-sm">How We Work</span>
          <h2 className="text-4xl md:text-5xl mt-4 text-white">Our Process</h2>
          <div className="w-20 h-1 bg-orange mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center">
              <div className="w-16 h-16 bg-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-navy font-black text-lg">{step.step}</span>
              </div>
              <h4 className="text-white text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-white/60">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    
    <CTA setPage={setPage} />
  </div>
);