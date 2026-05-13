import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '../common/PageHero';
import { CTA } from '../common/CTA';
import { IMGS } from '../../constants/image';
import { teamData } from '../../data/team';
import { valuesData, milestonesData } from '../../data/company';
import type { Page } from '../../types';

// Map icon strings to actual components
import { Shield, Award, Users, Globe } from 'lucide-react';

const valueIconMap: Record<string, any> = {
  Shield: <Shield className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
  Globe: <Globe className="w-8 h-8" />,
};

interface AboutPageProps {
  setPage: (p: Page) => void;
}

export const AboutPage = ({ setPage }: AboutPageProps) => (
  <div>
    <PageHero title="About Us" subtitle="Over 35 years of engineering excellence and trusted delivery." 
      bgImage={IMGS.about} breadcrumb="About" />
    
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img src={IMGS.about} alt="About Asiam" className="w-full h-auto" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange/10 -z-0 rounded-sm" />
            <div className="absolute -top-10 -left-10 w-32 h-32 border-l-4 border-t-4 border-orange -z-0" />
            <div className="absolute bottom-8 left-8 z-20 bg-navy p-6 shadow-xl">
              <div className="text-orange text-4xl font-extrabold mb-1">35+</div>
              <div className="text-white text-xs font-bold uppercase tracking-widest">Years of Trust</div>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-orange font-bold uppercase tracking-widest text-sm">Our Story</span>
            <h2 className="text-4xl md:text-5xl mt-4 mb-8">Engineering Excellence Since 1989</h2>
            <p className="text-slate text-lg leading-relaxed mb-6">
              Asiam Construction was founded in 1989 with a simple belief: that great structures are built on integrity, precision, 
              and an unwavering commitment to the people who use them.
            </p>
            <p className="text-slate leading-relaxed mb-8">
              What began as a small family-owned firm has grown into a multi-billion dollar international construction enterprise — 
              but our values have never changed.
            </p>
            <div className="space-y-4">
              {['Uncompromising Safety Standards', 'Innovative Engineering Solutions', 'Sustainable Building Practices', 'Client-Centric Project Management'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange w-5 h-5 flex-shrink-0" />
                  <span className="text-navy font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        
        {/* Values Section */}
        <div className="text-center mb-16">
          <span className="text-orange font-bold uppercase tracking-widest text-sm">Our Values</span>
          <h2 className="text-4xl md:text-5xl mt-4 mb-6">What Drives Us</h2>
          <div className="w-20 h-1 bg-orange mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 mb-24">
          {valuesData.map((value, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} 
              className="text-center p-8 bg-slate/5 hover-lift">
              <div className="text-orange mb-4 flex justify-center">{valueIconMap[value.icon]}</div>
              <h4 className="text-xl font-bold mb-3">{value.title}</h4>
              <p className="text-slate text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    
    {/* Milestones Section */}
    <section className="relative py-24" style={{ backgroundImage: `url(${IMGS.portfolio_bg})`, backgroundSize: 'cover', 
      backgroundAttachment: 'fixed', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-navy/90" />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange font-bold uppercase tracking-widest text-sm">Our Journey</span>
          <h2 className="text-4xl md:text-5xl mt-4 text-white">35 Years of Milestones</h2>
        </div>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-orange/30" />
          <div className="space-y-12">
            {milestonesData.map((milestone, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-8 items-start">
                <div className="w-16 h-16 bg-orange rounded-full flex items-center justify-center text-navy font-black text-sm z-10 relative flex-shrink-0">
                  {milestone.year}
                </div>
                <div className="bg-white/5 border border-white/10 p-6 flex-1 backdrop-blur-sm">
                  <p className="text-white/80">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
    
    {/* Team Section */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange font-bold uppercase tracking-widest text-sm">Leadership</span>
          <h2 className="text-4xl md:text-5xl mt-4 mb-6">Meet Our Team</h2>
          <div className="w-20 h-1 bg-orange mx-auto" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {teamData.map((member, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group text-center">
              <div className="relative mb-6 overflow-hidden rounded-sm w-48 h-48 mx-auto">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-orange/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h4 className="text-xl font-bold mb-1">{member.name}</h4>
              <div className="text-orange font-semibold text-sm mb-3">{member.title}</div>
              <p className="text-slate text-sm">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    
    <CTA setPage={setPage} />
  </div>
);