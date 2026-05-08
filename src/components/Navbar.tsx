"use client";

import React, { useState, useEffect, useRef } from "react";
import { services } from "@/data/site-data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail, Network, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    subLinks: services.map(s => ({ name: s.title, href: `/services/${s.slug}` })),
    isGrid: true
  },
  {
    name: "Pages",
    href: "#",
    subLinks: [
      { name: "Projects", href: "/projects" },
      { name: "Blog", href: "/blog" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-1000 flex justify-center pointer-events-none px-[10px] transition-all duration-500">
      <header
        style={{
          boxShadow: isScrolled
            ? "0 8px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)"
            : "0 4px 20px rgba(0,0,0,0.07)",
          background: "#ffffff",
        }}
        className={cn(
          "w-full max-w-7xl pointer-events-auto transition-all duration-500 flex flex-col justify-center backdrop-blur-md border border-gray-200",
          isScrolled
            ? "mt-[10px] rounded-[22px] h-[70px]"
            : "mt-0 rounded-b-[24px] h-[80px]"
        )}
      >
        <div className="px-8 flex items-center justify-between w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center no-underline shrink-0 select-none">
            <img 
              src="/images/logo/logo-Copy.png" 
              alt="Net-Change Logo" 
              className="h-[35px] lg:h-[45px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8" ref={dropdownRef}>
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative flex items-center"
                onMouseEnter={() => setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {link.subLinks ? (
                  <Link
                    href={link.href}
                    className="cursor-pointer flex items-center gap-1 h-full no-underline"
                  >
                    <span
                      className={cn(
                        "text-[11.5px] font-extrabold uppercase tracking-[0.12em] transition-colors leading-none",
                        pathname.startsWith(link.href) && link.href !== "#" || openDropdown === link.name
                          ? "text-accent"
                          : "text-gray-800 hover:text-accent"
                      )}
                    >
                      {link.name}
                    </span>
                    <ChevronDown
                      size={13}
                      className={cn(
                        "text-gray-500 transition-transform duration-300 mt-px",
                        openDropdown === link.name && "rotate-180 text-accent"
                      )}
                    />
                  </Link>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      "text-[11.5px] font-extrabold uppercase tracking-[0.12em] transition-colors no-underline leading-none",
                      (pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/"))
                        ? "text-accent"
                        : "text-gray-800 hover:text-accent"
                    )}
                  >
                    {link.name}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.subLinks && openDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 pointer-events-auto",
                        (link as any).isGrid ? "w-[450px]" : "w-48"
                      )}
                    >
                      <div className={cn(
                        "bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden p-1.5",
                        (link as any).isGrid && "grid grid-cols-2 gap-1 p-2"
                      )}>
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={cn(
                              "flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-300 no-underline group/item",
                              (link as any).isGrid ? "text-[9.5px] py-3 h-full" : "text-[10px]",
                              pathname === sub.href
                                ? "bg-accent/5 text-accent"
                                : "text-gray-600 hover:bg-accent/5 hover:text-accent"
                            )}
                            onClick={() => setOpenDropdown(null)}
                          >
                            <span className="font-bold uppercase tracking-wider line-clamp-1 transition-colors">{sub.name}</span>
                            <Plus 
                              size={11} 
                              className={cn(
                                "transition-all duration-300 shrink-0",
                                pathname === sub.href ? "text-accent opacity-100" : "text-gray-300 opacity-0 group-hover/item:opacity-100 group-hover/item:text-accent"
                              )} 
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <div className="flex lg:hidden items-center justify-end">
            <button
              className="p-2 rounded-xl text-primary hover:bg-gray-100 transition-all pointer-events-auto"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-1100 lg:hidden pointer-events-auto"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 h-screen w-full max-w-[320px] bg-white z-1101 shadow-2xl p-8 flex flex-col lg:hidden pointer-events-auto overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-10">
                  <Link href="/" className="flex items-center no-underline" onClick={() => setIsMobileMenuOpen(false)}>
                    <img 
                      src="/images/logo/logo.png" 
                      alt="Net-Change Logo" 
                      className="h-[30px] w-auto object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X size={24} className="text-gray-900" />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      {link.subLinks ? (
                        <div className="space-y-4">
                          <button
                            className="flex items-center justify-between w-full text-[11px] font-bold text-gray-900 uppercase tracking-widest"
                            onClick={() => setOpenDropdown(openDropdown === link.name ? null : link.name)}
                          >
                            {link.name}
                            <ChevronDown size={14} className={cn("transition-transform", openDropdown === link.name && "rotate-180")} />
                          </button>
                          <AnimatePresence>
                            {openDropdown === link.name && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="pl-4 flex flex-col gap-4 border-l-2 border-primary/20 ml-1 overflow-hidden"
                              >
                                {link.href !== "#" && (
                                  <Link
                                    href={link.href}
                                    className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-accent no-underline transition-colors border-b border-gray-100 pb-2 mb-2"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    View All {link.name}
                                  </Link>
                                )}
                                {link.subLinks.map((sub) => (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    className={cn(
                                      "text-[10px] font-bold uppercase tracking-widest no-underline transition-colors",
                                      pathname === sub.href ? "text-accent" : "text-gray-600 hover:text-accent"
                                    )}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={cn(
                            "text-[11px] font-bold uppercase tracking-widest no-underline transition-colors",
                            (pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/")) 
                              ? "text-accent" 
                              : "text-gray-900 hover:text-accent"
                          )}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {link.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-auto pt-8 border-t border-gray-100 space-y-4">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-gray-900 uppercase tracking-widest">
                    <Phone size={18} className="text-primary" />
                    +1 (555) 000-1234
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-gray-900 uppercase tracking-widest">
                    <Mail size={18} className="text-primary" />
                    info@net-change.com
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};
