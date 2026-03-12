'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'How it Works', href: '#' },
    { label: 'Features', href: '#' },
    { label: 'About us', href: '#' },
    { label: 'Contact US', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Nav Container */}
          <div className="hidden gap-8 rounded-full bg-gray-100 px-8 py-3 md:flex md:items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center font-bold text-xl">
              <span style={{ color: '#EDAB0C' }} className="font-syne">Ever</span>
              <span style={{ color: '#122C6F' }} className="font-syne">Ride</span>
            </Link>

            {/* Divider */}
            <div className="h-6 w-px rounded-full bg-gray-300"></div>

            {/* Navigation Links */}
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 transition-colors hover:text-[#1E9EC0]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-[#122C6F]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Follow Now Button */}
          <button
            className="hidden md:block rounded-full px-8 py-2.5 font-medium transition-all"
            style={{
              backgroundColor: 'white',
              color: '#122C6F',
              border: '2px solid #122C6F',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#122C6F';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#122C6F';
            }}
          >
            Follow Now
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="mt-4 flex flex-col gap-4 border-t border-gray-200 pt-4 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-[#1E9EC0]"
              >
                {link.label}
              </Link>
            ))}
            <button
              className="mt-2 rounded-full px-8 py-2.5 font-medium transition-all"
              style={{
                backgroundColor: 'white',
                color: '#122C6F',
                border: '2px solid #122C6F',
              }}
            >
              Follow Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
