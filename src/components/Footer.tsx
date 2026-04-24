"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ChevronRight, Network } from "lucide-react";
import { services as siteServices } from "@/data/site-data";

export const Footer = () => {
  // Use the same first 9 services as the homepage/index page
  const footerServices = siteServices.slice(0, 9);

  return (
    <footer className="bg-heading pt-24 pb-12 text-white relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary opacity-[0.02] rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 mb-20">
          {/* About Column */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2.5 no-underline group shrink-0">
              <img
                src="/images/logo/logosmall.png"
                alt="Net-Change Logo"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed font-medium">
              We guide traditional enterprises through the difficult transition to a cloud-first,
              data-driven, and agile culture. Transforming businesses through digital velocity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-black text-white mb-10 relative uppercase tracking-tighter flex items-center italic">
              <span className="text-primary underline underline-offset-8 decoration-2 px-0.5">Explo</span>re
            </h4>
            <ul className="space-y-4 list-none p-0 m-0">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Our Projects', href: '/projects' },
                { name: 'Blog Posts', href: '/blog' },
                { name: 'Contact Now', href: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="flex items-center gap-2 text-white/70 hover:text-primary transition-all duration-300 no-underline text-[10px] font-black uppercase tracking-widest italic">
                    <ChevronRight size={14} className="text-primary" /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* IT Services */}
          <div>
            <h4 className="text-lg font-black text-white mb-10 relative uppercase tracking-tighter flex items-center italic">
              <span className="text-primary underline underline-offset-8 decoration-2 px-0.5">Soluti</span>ons
            </h4>
            <ul className="space-y-4 list-none p-0 m-0">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="flex items-center gap-2 text-white/70 hover:text-primary transition-all duration-300 no-underline text-[10px] font-black uppercase tracking-widest italic">
                    <ChevronRight size={14} className="text-primary" /> {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-black text-white mb-10 relative uppercase tracking-tighter flex items-center italic">
              <span className="text-primary underline underline-offset-8 decoration-2 px-0.5">Reac</span>h Us
            </h4>
            <ul className="space-y-6 list-none p-0 m-0">
              <li className="flex gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin size={18} className="text-primary" />
                </div>
                <span className="text-sm font-bold text-white/70 leading-relaxed">123 IT Tower, Business Hub,<br />Silicon Valley, CA 94043</span>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <Phone size={18} className="text-primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <a href="tel:+15550001234" className="text-sm font-bold text-white/70 hover:text-accent transition-colors no-underline">+1 (555) 000-1234</a>
                  <a href="tel:+15550005678" className="text-sm font-bold text-white/70 hover:text-accent transition-colors no-underline">+1 (555) 000-5678</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <Mail size={18} className="text-primary" />
                </div>
                <div className="flex flex-col gap-1 overflow-hidden">
                  <a href="mailto:contact@net-change.com" className="text-sm font-bold text-white/70 hover:text-accent transition-colors no-underline truncate">contact@net-change.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold text-white/50">
          <p>© {new Date().getFullYear()} Net-Change. All Rights Reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary transition-colors no-underline">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors no-underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
