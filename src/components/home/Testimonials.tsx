import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { IMGS } from '../../constants/image';
import { testimonialsData } from '../../data/testimonials';

export const Testimonials = () => (
  <section className="relative py-24 overflow-hidden" 
    style={{ backgroundImage: `url(${IMGS.services_bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
    <div className="absolute inset-0 bg-navy/90" />
    <div className="relative z-10 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-orange font-bold uppercase tracking-widest text-sm">Client Testimonials</span>
        <h2 className="text-4xl md:text-5xl mt-4 text-white">What Our Clients Say</h2>
        <div className="w-20 h-1 bg-orange mx-auto mt-6" />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
            <div className="flex gap-1 mb-6">
              {Array(testimonial.rating).fill(null).map((_, j) => (
                <Star key={j} className="w-5 h-5 text-orange fill-orange" />
              ))}
            </div>
            <p className="text-white/80 leading-relaxed mb-8 italic">"{testimonial.text}"</p>
            <div>
              <div className="text-white font-bold">{testimonial.name}</div>
              <div className="text-orange text-sm">{testimonial.title}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);