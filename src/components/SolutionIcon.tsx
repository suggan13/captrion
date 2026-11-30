import {
  Users,
  UserCheck,
  Briefcase,
  Calculator,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import type { SolutionItem } from '../data/siteData';

interface SolutionIconProps {
  name: SolutionItem['iconName'];
  className?: string;
}

export function SolutionIcon({ name, className = 'w-5 h-5' }: SolutionIconProps) {
  switch (name) {
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'Calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
