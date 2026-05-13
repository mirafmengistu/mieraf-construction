import { 
  Construction, 
  Building2, 
  Factory, 
  Home, 
  Wrench, 
  Globe,
  Shield,
  Award,
  HardHat,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Construction: Construction,
  Building2: Building2,
  Factory: Factory,
  Home: Home,
  Wrench: Wrench,
  Globe: Globe,
  Shield: Shield,
  Award: Award,
  HardHat: HardHat,
  Users: Users,
  MapPin: MapPin,
  Phone: Phone,
  Mail: Mail,
  Clock: Clock,
  Facebook: Facebook,
  Twitter: Twitter,
  Linkedin: Linkedin,
  Instagram: Instagram,
};

interface IconMapperProps {
  name: string;
  className?: string;
}

export const IconMapper = ({ name, className = "w-6 h-6" }: IconMapperProps) => {
  const IconComponent = iconMap[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
};