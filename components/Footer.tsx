import React from 'react';
import { Code2, Mail, MapPin, Phone, Twitter, Linkedin, Github, Instagram } from 'lucide-react';
import { BRAND_NAME } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-blue-600 flex items-center justify-center">
                <Code2 className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white">{BRAND_NAME}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering businesses with innovative digital solutions. From concept to code, we bring your vision to life.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-brand-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-400 transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">E-commerce Solutions</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Cloud Integration</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Our Work</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <span>123 Tech Park, Innovation Drive,<br/>Silicon Valley, CA 94025</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <a href="mailto:hello@dakshinee.com" className="hover:text-white transition-colors">hello@dakshinee.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-500 flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-white transition-colors">+1 (555) 123-4567</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};