import { LucideIcon } from 'lucide-react';

export enum ServiceType {
  WEBSITE = 'Website Design',
  ANDROID = 'Android App',
  ECOMMERCE = 'E-commerce App',
  CUSTOM = 'Custom Design',
}

export interface IService {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface IContactFormInputs {
  name: string;
  email: string;
  service: ServiceType | '';
  message: string;
}

export interface INavLink {
  name: string;
  href: string;
}

export interface IBlogPost {
  id: number;
  title: string;
  description: string;
  cover_image: string | null;
  url: string;
  readable_publish_date: string;
  tag_list: string[];
  user: {
    name: string;
    profile_image_90: string;
  };
}

export interface IUser {
  name: string;
  email: string;
  avatar: string;
}