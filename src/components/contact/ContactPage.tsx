import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../common/PageHero';
import { IMGS } from '../../constants/image';
import { contactInfo } from '../../data/company';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const iconMap: Record<string, any> = {
  MapPin: <MapPin className="w-6 h-6 text-orange" />,
  Phone: <Phone className="w-6 h-6 text-orange" />,
  Mail: <Mail className="w-6 h-6 text-orange" />,
  Clock: <Clock className="w-6 h-6 text-orange" />,
};

export const ContactPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '', email: '', phone: '', service: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to an API
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };
  
  return (
    <div>
      <PageHero title="Contact Us" subtitle="Let's discuss your next project. We'd love to hear from you." 
        bgImage={IMGS.contact_bg} breadcrumb="Contact" />
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info Side */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-orange font-bold uppercase tracking-widest text-sm">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl mt-4 mb-8">We're Ready to Build With You</h2>
              <p className="text-slate text-lg leading-relaxed mb-12">
                Whether you have a large infrastructure project or a commercial development in mind, 
                our team is ready to provide expert consultation.
              </p>
              
              <div className="space-y-8 mb-12">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-14 h-14 bg-orange/10 flex items-center justify-center rounded-sm flex-shrink-0">
                      {iconMap[item.icon]}
                    </div>
                    <div>
                      <div className="font-bold text-navy mb-1">{item.label}</div>
                      {item.label === 'Email' ? (
                        <a href={`mailto:${item.value}`} className="text-slate hover:text-orange transition-colors">{item.value}</a>
                      ) : item.label === 'Phone' ? (
                        <a href={`tel:${item.value.replace(/[^0-9+]/g, '')}`} className="text-slate hover:text-orange transition-colors">{item.value}</a>
                      ) : (
                        <div className="text-slate">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Map Placeholder */}
              <div className="relative h-64 rounded-sm overflow-hidden" 
                style={{ backgroundImage: `url(${IMGS.contact_bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-navy/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-10 h-10 text-orange mx-auto mb-2" />
                    <p className="font-bold">123 Construction Way</p>
                    <p className="text-white/70 text-sm">New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Contact Form Side */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-slate/5 p-10">
                <h3 className="text-2xl font-bold mb-8">Request a Quote</h3>
                
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} 
                    className="text-center py-12">
                    <div className="w-20 h-20 bg-orange rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-navy" />
                    </div>
                    <h4 className="text-2xl font-bold mb-4">Message Sent!</h4>
                    <p className="text-slate mb-8">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} 
                      className="bg-navy text-white font-bold py-3 px-8 rounded-sm hover:bg-navy/90 transition-all">
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Full Name *</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} 
                          placeholder="Natnael Alemayehu" 
                          className="w-full bg-white border border-slate/20 py-3 px-4 focus:outline-none focus:border-orange transition-colors" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Email Address *</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} 
                          placeholder="natnael@company.com" 
                          className="w-full bg-white border border-slate/20 py-3 px-4 focus:outline-none focus:border-orange transition-colors" />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Phone Number</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} 
                          placeholder="+251 (555) 000-000" 
                          className="w-full bg-white border border-slate/20 py-3 px-4 focus:outline-none focus:border-orange transition-colors" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-navy mb-2">Service Required *</label>
                        <select name="service" required value={formData.service} onChange={handleChange} 
                          className="w-full bg-white border border-slate/20 py-3 px-4 focus:outline-none focus:border-orange transition-colors">
                          <option value="">Select a service</option>
                          <option>Civil Engineering</option>
                          <option>Commercial Construction</option>
                          <option>Industrial Facilities</option>
                          <option>Residential Development</option>
                          <option>Renovation & Restoration</option>
                          <option>Energy & Power</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-navy mb-2">Project Details *</label>
                      <textarea name="message" required rows={6} value={formData.message} onChange={handleChange} 
                        placeholder="Tell us about your project, timeline, and budget..." 
                        className="w-full bg-white border border-slate/20 py-3 px-4 focus:outline-none focus:border-orange transition-colors resize-none" />
                    </div>
                    
                    <button type="submit" 
                      className="w-full bg-orange hover:bg-orange/90 text-navy font-bold py-4 rounded-sm transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" /> Submit Request
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};