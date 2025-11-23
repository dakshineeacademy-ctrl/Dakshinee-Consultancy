import { Layout, Smartphone, ShoppingCart, PenTool } from 'lucide-react';
import { IService, INavLink, ServiceType } from './types';

export const BRAND_NAME = "Dakshinee Consultancy";

export const NAV_LINKS: INavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: IService[] = [
  {
    id: 'web',
    title: ServiceType.WEBSITE,
    description: 'Responsive, high-performance websites built with React, Next.js, and modern CSS frameworks.',
    icon: Layout,
    color: 'text-blue-400'
  },
  {
    id: 'android',
    title: ServiceType.ANDROID,
    description: 'Native and cross-platform mobile applications designed for optimal user experience and performance.',
    icon: Smartphone,
    color: 'text-green-400'
  },
  {
    id: 'ecommerce',
    title: ServiceType.ECOMMERCE,
    description: 'Scalable online stores with secure payment gateways, inventory management, and conversion optimization.',
    icon: ShoppingCart,
    color: 'text-purple-400'
  },
  {
    id: 'custom',
    title: ServiceType.CUSTOM,
    description: 'Tailor-made digital solutions including branding, UI/UX prototyping, and unique software tools.',
    icon: PenTool,
    color: 'text-pink-400'
  }
];