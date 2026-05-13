import { IMGS } from '../constants/image';
import type { TeamMember } from '../types';

export const teamData: TeamMember[] = [
  { 
    name: 'Michael Asiam', 
    title: 'Founder & CEO', 
    image: IMGS.team1, 
    bio: '35 years leading landmark construction projects worldwide.' 
  },
  { 
    name: 'Sarah Chen', 
    title: 'Chief Engineer', 
    image: IMGS.team2, 
    bio: 'Expert in complex structural and civil engineering solutions.' 
  },
  { 
    name: 'David Okafor', 
    title: 'VP of Operations', 
    image: IMGS.team3, 
    bio: 'Drives operational excellence across all project deliveries.' 
  },
];