
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Flower2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-2 border-[#C69A45] bg-gradient-to-r from-[#511512] to-[#3D0D0B] text-[#FFF3DD]">

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">

        {/* Brand Message */}
        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-2">
            <Flower2 className="h-5 w-5 text-[#D6AD58]" />

            <h3 className="font-serif text-sm font-bold text-[#FFF3DD] sm:text-base">
              Made with Tradition & Love
            </h3>
          </div>

          <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />

        </div>

        {/* Navigation Links */}
        <div className="my-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#C69A45]/20 py-3 text-[11px] text-[#F8E7CB]/80 sm:gap-x-7 sm:text-xs">

          <Link
            to="/our-poornalu"
            className="transition hover:text-[#D6AD58]"
          >
            Our Poornalu
          </Link>

          <Link
            to="/about"
            className="transition hover:text-[#D6AD58]"
          >
            Our Heritage
          </Link>

          <Link
            to="/contact"
            className="transition hover:text-[#D6AD58]"
          >
            Contact
          </Link>

          <Link
            to="/customer/dashboard"
            className="transition hover:text-[#D6AD58]"
          >
            My Orders
          </Link>

        </div>

        {/* Copyright */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#F8E7CB]/55 sm:text-xs">

          <p>
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <p className="text-[#D6AD58]/80">
            Andhra Tradition
          </p>

        </div>

      </div>
    </footer>
  );
};
