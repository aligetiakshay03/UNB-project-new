import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'BRANDS', path: '/brands' },
    { name: 'SUSTAINABILITY', path: '/sustainability' },
    { name: 'CAREERS', path: '/careers' },
    { name: 'NEWS & MEDIA', path: '/news' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="UNB Home">
            <img
              src="/images/unb-reference/unb-logo.png"
              alt="United National Breweries Logo"
              className="h-12 w-auto object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-wider text-unb-navy leading-none">UNB</span>
              <span className="text-[10px] font-semibold tracking-wide text-unb-navy uppercase mt-0.5">United National Breweries</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[11px] lg:text-xs font-bold tracking-wider transition-colors whitespace-nowrap px-2 lg:px-3 py-1.5 ${
                    active
                      ? 'bg-unb-navy text-white'
                      : 'text-unb-navy hover:text-unb-amber'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-gray-700 hover:text-unb-navy hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 text-sm font-bold tracking-wider ${
                isActive(link.path)
                  ? 'bg-unb-navy text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
