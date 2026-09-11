import { Construction, MapPin, Phone, Mail, ChevronRight, Clock } from 'lucide-react';
import {FaFacebook, FaTwitter, FaLinkedin, FaInstagram} from 'react-icons/fa';
import { navLinks, socialLinks } from '../../constants/navigation';
import { contactInfo } from '../../data/company';
import type { Page } from '../../types';

interface FooterProps {
  setPage: (p: Page) => void;
}

const iconMap: Record<string, any> = {
  Facebook: FaFacebook,
  Twitter: FaTwitter,
  Linkedin: FaLinkedin,
  Instagram: FaInstagram,
  MapPin: MapPin,
  Phone: Phone,
  Mail: Mail,
  Clock: Clock,
};

export const Footer = ({ setPage }: FooterProps) => {
  const go = (page: Page) => { 
    setPage(page); 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };
  
  return (
    <footer className="bg-navy pt-24 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-orange flex items-center justify-center rounded-sm">
                <Construction className="text-navy w-5 h-5" />
              </div>
              <span className="text-2xl font-display font-extrabold tracking-tighter">ASIAM<span className="text-orange">.</span></span>
            </div>
            <p className="text-white/50 leading-relaxed mb-8">Building the future with precision and integrity. Leading the way in civil, commercial, and industrial construction since 1989.</p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => {
                const Icon = iconMap[social.icon];
                return (
                  <a key={i} href={social.url} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange hover:text-navy transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 border-l-4 border-orange pl-4">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              {navLinks.map((link) => (
                <li key={link.page}>
                  <button onClick={() => go(link.page)} className="hover:text-orange transition-colors flex items-center gap-2 capitalize">
                    <ChevronRight className="w-4 h-4" /> {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 border-l-4 border-orange pl-4">Contact Info</h4>
            <ul className="space-y-6 text-white/60">
              {contactInfo.map((info, i) => {
                const Icon = iconMap[info.icon];
                return (
                  <li key={i} className="flex gap-4">
                    <Icon className="text-orange w-6 h-6 flex-shrink-0" />
                    {info.label === 'Email' ? (
                      <a href={`mailto:${info.value}`} className="hover:text-orange transition-colors">{info.value}</a>
                    ) : info.label === 'Phone' ? (
                      <a href={`tel:${info.value.replace(/[^0-9+]/g, '')}`} className="hover:text-orange transition-colors">{info.value}</a>
                    ) : (
                      <span>{info.value}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-8 border-l-4 border-orange pl-4">Newsletter</h4>
            <p className="text-white/50 mb-6">Subscribe to get our latest project updates and news.</p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Your Email Address" className="bg-white/5 border border-white/10 rounded-sm py-3 px-4 focus:outline-none focus:border-orange transition-colors" />
              <button className="bg-orange text-navy font-bold py-3 rounded-sm hover:bg-orange/90 transition-all">Subscribe Now</button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-sm">
          <p>© 2026 Asiam Construction. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};