import { FileText, Gavel, Landmark, Scale, ShieldCheck, Users } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'h-6 w-6 text-[#C9A34A]' }: ServiceIconProps) {
  switch (name) {
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'FileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'Gavel':
      return <Gavel className={className} aria-hidden="true" />;
  }
}
