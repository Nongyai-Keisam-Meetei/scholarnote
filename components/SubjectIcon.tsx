import {
  Cpu,
  Leaf,
  Monitor,
  Radio,
  Sigma,
  Terminal,
  Zap,
} from 'lucide-react';
import type { SubjectIconName } from '@/lib/scholar-data';

interface SubjectIconProps {
  name: SubjectIconName;
  className?: string;
}

export function SubjectIcon({ name, className = 'w-4 h-4' }: SubjectIconProps) {
  switch (name) {
    case 'functions':
      return <Sigma className={className} aria-hidden="true" />;
    case 'bolt':
      return <Zap className={className} aria-hidden="true" />;
    case 'cell_tower':
      return <Radio className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'eco':
      return <Leaf className={className} aria-hidden="true" />;
    case 'computer':
      return <Monitor className={className} aria-hidden="true" />;
    case 'memory':
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <Sigma className={className} aria-hidden="true" />;
  }
}
