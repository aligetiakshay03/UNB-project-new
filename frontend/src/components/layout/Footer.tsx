import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-unb-navy text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1: Brand */}
          <div className="space-y-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="UNB Home">
              <img
                src="/images/unb-reference/unb-logo.png"
                alt="United National Breweries Logo"
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-wider text-white leading-none">UNB</span>
                <span className="text-[10px] font-medium tracking-wide text-blue-200 uppercase mt-0.5">United National Breweries</span>
              </div>
            </Link>

            <p className="text-xs font-bold text-white">
              Proudly brewing for South Africa.
            </p>
            <p className="text-xs text-blue-200 leading-relaxed">
              Celebrating heritage. Building communities. Creating a better future.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-unb-amber flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-unb-amber flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-unb-amber uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li><Link to="/about" className="hover:text-unb-amber transition-colors">About Us</Link></li>
              <li><Link to="/brands" className="hover:text-unb-amber transition-colors">Brands</Link></li>
              <li><Link to="/sustainability" className="hover:text-unb-amber transition-colors">Sustainability</Link></li>
              <li><Link to="/careers" className="hover:text-unb-amber transition-colors">Careers</Link></li>
              <li><Link to="/news" className="hover:text-unb-amber transition-colors">News &amp; Media</Link></li>
              <li><Link to="/contact" className="hover:text-unb-amber transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Brands */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-unb-amber uppercase mb-4">Our Brands</h3>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li><Link to="/brands/chibuku" className="hover:text-unb-amber transition-colors">Chibuku</Link></li>
              <li><Link to="/brands/ijuba" className="hover:text-unb-amber transition-colors">Ijuba</Link></li>
              <li><Link to="/brands/leopard" className="hover:text-unb-amber transition-colors">Leopard</Link></li>
              <li><Link to="/brands/tlokwe" className="hover:text-unb-amber transition-colors">Tlokwe</Link></li>
              <li><Link to="/brands/ukhozi-mageu" className="hover:text-unb-amber transition-colors">Ukhozi Mageu</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-unb-amber uppercase mb-4">Contact Us</h3>
            <div className="space-y-4 text-sm text-blue-100">
              {/* Email */}
              <a
                href="mailto:enquiries@unbreweries.co.za"
                className="flex items-center gap-3 hover:text-unb-amber transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-unb-amber flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <span>enquiries@unbreweries.co.za</span>
              </a>
              {/* Phone */}
              <a
                href="tel:+27119906300"
                className="flex items-center gap-3 hover:text-unb-amber transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-unb-amber flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <span>+27 11 990 6300</span>
              </a>
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-unb-amber flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <span>
                  Phelindaba Brewery (Head Office)<br />
                  1000 Maunde Street,<br />
                  Pretoria Industrial, Pretoria, 0183
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer bottom / copyright */}
      <div className="border-t border-blue-900/50 py-5 text-center text-xs text-blue-200/70">
        <p>© 2026 United National Breweries. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-1.5">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span>|</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
};
