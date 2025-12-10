'use client';

import Link from 'next/link';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
  ],
  support: [
    { name: 'Contact', href: '#contact' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Email', href: 'mailto:hello@curatedfashion.com', icon: Mail },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white mb-4 block">
              Curated Fashion Boutique
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Discover handpicked fashion pieces that define your unique style and elevate your wardrobe.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-slate-900 hover:bg-violet-600 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Company
            </h4>
            <div className="space-y-3">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support Links */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Support
            </h4>
            <div className="space-y-3">
              {footerLinks.support.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-violet-400 text-sm transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Stay Updated
            </h4>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to get exclusive access to new collections and styling tips.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-l-lg bg-slate-900 border border-slate-800 px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-600"
              />
              <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-r-lg transition-colors duration-300 text-sm font-semibold">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Curated Fashion Boutique. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <Link href="#" className="hover:text-violet-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-violet-400 transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-violet-400 transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}