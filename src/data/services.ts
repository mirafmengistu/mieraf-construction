import { IMGS } from '../constants/image';
import type { Service } from '../types';

export const servicesData: Service[] = [
  { 
    title: 'Civil Engineering', 
    icon: 'Construction',
    image: IMGS.civil, 
    description: 'Our civil engineering division handles roads, highways, bridges, drainage, and complete urban infrastructure development.', 
    features: ['Road & Highway Construction', 'Bridge Engineering', 'Drainage & Waterworks', 'Urban Infrastructure'] 
  },
  { 
    title: 'Commercial Construction', 
    icon: 'Building2',
    image: IMGS.commercial, 
    description: 'We deliver state-of-the-art commercial spaces — from high-rise office towers to expansive retail centers.', 
    features: ['Office Towers', 'Retail Centers', 'Hospitality Buildings', 'Mixed-Use Developments'] 
  },
  { 
    title: 'Industrial Facilities', 
    icon: 'Factory',
    image: IMGS.industrial, 
    description: 'Specialized construction of manufacturing plants, logistics hubs, and heavy industrial structures.', 
    features: ['Manufacturing Plants', 'Logistics & Warehousing', 'Energy Facilities', 'Processing Plants'] 
  },
  { 
    title: 'Residential Development', 
    icon: 'Home',
    image: IMGS.residential, 
    description: 'Premium residential communities and high-rise apartment developments with meticulous attention to livability.', 
    features: ['Luxury Apartments', 'Gated Communities', 'High-Rise Residences', 'Affordable Housing'] 
  },
  { 
    title: 'Renovation & Restoration', 
    icon: 'Wrench',
    image: IMGS.renovation, 
    description: 'Expert renovation, modernization, and heritage restoration services that breathe new life into existing structures.', 
    features: ['Heritage Restoration', 'Structural Upgrades', 'Interior Refurbishment', 'Seismic Retrofitting'] 
  },
  { 
    title: 'Energy & Power', 
    icon: 'Globe',
    image: IMGS.energy, 
    description: 'End-to-end construction of power generation facilities, renewable energy installations, and transmission infrastructure.', 
    features: ['Solar Farms', 'Wind Energy Installations', 'Power Substations', 'Transmission Lines'] 
  },
];

export const homeServicesData = [
  { 
    title: 'Civil Engineering', 
    icon: 'Construction',
    image: IMGS.civil, 
    description: 'Comprehensive infrastructure solutions including roads, bridges, and urban development projects.' 
  },
  { 
    title: 'Commercial Build', 
    icon: 'Building2',
    image: IMGS.commercial, 
    description: 'State-of-the-art office complexes, retail centers, and hospitality structures built to perfection.' 
  },
  { 
    title: 'Industrial Facilities', 
    icon: 'Factory',
    image: IMGS.industrial, 
    description: 'Large-scale manufacturing plants, warehouses, and energy facilities with specialized engineering.' 
  },
];