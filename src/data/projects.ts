import { IMGS } from '../constants/image';
import type { Project } from '../types';

export const projectsData: Project[] = [
  { title: 'The Grand Plaza', category: 'Commercial', image: IMGS.p1, year: '2023', value: '$120M', location: 'New York, NY' },
  { title: 'Metro Bridge Link', category: 'Civil', image: IMGS.p2, year: '2022', value: '$85M', location: 'Chicago, IL' },
  { title: 'Tech Hub Campus', category: 'Industrial', image: IMGS.p3, year: '2023', value: '$200M', location: 'Austin, TX' },
  { title: 'Skyline Residences', category: 'Residential', image: IMGS.p4, year: '2021', value: '$95M', location: 'Miami, FL' },
  { title: 'Oceanic Port Terminal', category: 'Industrial', image: IMGS.p5, year: '2022', value: '$310M', location: 'Houston, TX' },
  { title: 'Heritage Restoration', category: 'Commercial', image: IMGS.p6, year: '2020', value: '$45M', location: 'Boston, MA' },
  { title: 'Highway I-95 Extension', category: 'Civil', image: IMGS.p7, year: '2023', value: '$750M', location: 'Maryland' },
  { title: 'EnergyPark Solar', category: 'Industrial', image: IMGS.p8, year: '2022', value: '$180M', location: 'Arizona' },
];

export const featuredProjectsData = [
  { title: 'The Grand Plaza', category: 'Commercial', image: IMGS.p1 },
  { title: 'Metro Bridge Link', category: 'Civil', image: IMGS.p2 },
  { title: 'Tech Hub Campus', category: 'Industrial', image: IMGS.p3 },
  { title: 'Skyline Residences', category: 'Residential', image: IMGS.p4 },
];