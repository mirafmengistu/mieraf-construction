import { ReactNode } from 'react';

export type Page = 'home' | 'services' | 'portfolio' | 'about' | 'contact';

export interface Service {
  title: string;
  icon: string; // Changed from ReactNode to string
  image: string;
  description: string;
  features: string[];
}

export interface Project {
  title: string;
  category: string;
  image: string;
  year: string;
  value: string;
  location: string;
}

export interface Testimonial {
  text: string;
  name: string;
  title: string;
  rating: number;
}

export interface TeamMember {
  name: string;
  title: string;
  image: string;
  bio: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}