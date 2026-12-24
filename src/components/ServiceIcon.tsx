import React from 'react';
import {
  Fingerprint,
  CreditCard,
  ArrowLeftRight,
  QrCode,
  Receipt,
  Smartphone,
  Plane,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import type { ServiceCategory } from '../data/services';

interface ServiceIconProps {
  name: ServiceCategory['iconName'];
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  name,
  className = 'h-5 w-5',
}) => {
  switch (name) {
    case 'Fingerprint':
      return <Fingerprint className={className} />;
    case 'CreditCard':
      return <CreditCard className={className} />;
    case 'ArrowLeftRight':
      return <ArrowLeftRight className={className} />;
    case 'QrCode':
      return <QrCode className={className} />;
    case 'Receipt':
      return <Receipt className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Plane':
      return <Plane className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Layers':
    default:
      return <Layers className={className} />;
  }
};
