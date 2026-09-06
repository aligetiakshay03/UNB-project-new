import React from 'react';
import { Link } from 'react-router-dom';

export const CTABanner: React.FC = () => {
  return (
    <div className="bg-unb-amber py-4 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">

        {/* Left: icon + text */}
        <div className="flex items-center gap-3">
          {/* Mail icon in small white-bordered square */}
          <div className="w-8 h-8 border border-white/60 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>
          {/* Text */}
          <p className="text-white text-sm">
            <strong>Get In Touch</strong>
            {' | '}
            Questions, enquiries or trade opportunities? We&apos;d love to hear from you.
          </p>
        </div>

        {/* Right: Contact link */}
        <Link
          to="/contact"
          className="text-white font-bold text-sm tracking-wider uppercase hover:text-white/80 transition-colors whitespace-nowrap"
        >
          CONTACT US →
        </Link>

      </div>
    </div>
  );
};
