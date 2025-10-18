'use client';

import { useState, useEffect } from 'react';
import type { PersonalInfo } from '@/types/resume';
import PixelButton from '@/components/ui/8bit/Button';

interface HeaderProps {
  personalInfo: PersonalInfo;
}

export default function Header({ personalInfo }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 800);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navItems = [
    { label: 'ABOUT', href: '#about', color: 'cyan' },
    { label: 'EXPERIENCE', href: '#experience', color: 'blue' },
    { label: 'SKILLS', href: '#skills', color: 'purple' },
    { label: 'PROJECTS', href: '#projects', color: 'pink' },
    { label: 'EDUCATION', href: '#education', color: 'green' },
    { label: 'FAQ', href: '#faq', color: 'yellow' },
    { label: 'CONTACT', href: '#contact', color: 'red' },
  ];

  // 8-bit hamburger menu icon
  const renderHamburgerIcon = () => (
    <div className="grid grid-cols-3 gap-1 w-6 h-6">
      {[0, 3, 4, 5, 6, 7, 8].map(i => (
        <div key={i} className="bg-gray-800 border border-gray-900"></div>
      ))}
      {[1, 2].map(i => (
        <div key={i} className="bg-transparent"></div>
      ))}
    </div>
  );

  // 8-bit close icon
  const renderCloseIcon = () => (
    <div className="grid grid-cols-3 gap-0 w-6 h-6">
      {[0, 2, 3, 5, 6, 8].map(i => (
        <div key={i} className="bg-gray-800 border border-gray-900"></div>
      ))}
      {[1, 4, 7].map(i => (
        <div key={i} className="bg-transparent"></div>
      ))}
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(31,41,55,0.3)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* 8-bit Logo/Name */}
          <div className="flex-shrink-0">
            <a
              href="#hero"
              className="
                font-black text-2xl
                text-transparent bg-clip-text
                bg-gradient-to-r from-cyan-600 to-purple-600
                [text-shadow:_2px_2px_0px_rgb(31,41,55)]
                tracking-wider
                hover:scale-110 transition-transform
                relative
              "
            >
              {personalInfo.name.toUpperCase()}
              {/* Pixel decoration */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 border border-gray-800 animate-pulse"></div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center gap-2">
              {navItems.map((item, index) => (
                <div
                  key={item.href}
                  className="transform hover:scale-105 transition-all duration-200"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <a
                    href={item.href}
                    className={`
                      relative px-4 py-2
                      font-black text-xs
                      border-2 border-gray-800
                      transition-all duration-200
                      hover:shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                      hover:-translate-x-1 hover:-translate-y-1
                    `}
                    style={{
                      backgroundColor: item.color === 'cyan' ? '#06b6d4' :
                                     item.color === 'blue' ? '#3b82f6' :
                                     item.color === 'purple' ? '#a855f7' :
                                     item.color === 'pink' ? '#ec4899' :
                                     item.color === 'green' ? '#10b981' :
                                     item.color === 'yellow' ? '#facc15' :
                                     item.color === 'red' ? '#ef4444' : '#6b7280',
                    }}
                  >
                    <span className="text-white">{item.label}</span>
                    {/* Animated pixel border */}
                    <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-gray-800 animate-pulse"></div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 8-bit Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="
                relative p-3
                bg-cyan-400 border-2 border-gray-800
                shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                transition-all duration-200
                hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                hover:translate-x-1 hover:translate-y-1
                active:shadow-[0px_0px_0px_0px_rgba(31,41,55,1)]
                active:translate-x-2 active:translate-y-2
              "
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? renderCloseIcon() : renderHamburgerIcon()}
              {/* Pixel decoration */}
              <div
                className="absolute -top-1 -right-1 w-3 h-3 border-2 border-gray-800 animate-pulse"
                style={{
                  backgroundColor: ['#06b6d4', '#3b82f6', '#a855f7', '#ec4899'][pixelAnimation],
                }}
              ></div>
            </button>
          </div>
        </div>

        {/* 8-bit Mobile Navigation */}
        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden`}>
          <div className="relative">
            {/* 8-bit Menu Container */}
            <div className="bg-white border-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(31,41,55,1)] mt-4">
              {/* Pixel decoration header */}
              <div className="bg-gradient-to-r from-cyan-400 to-purple-400 p-4 border-b-4 border-gray-800">
                <div className="flex items-center gap-2">
                  <div className="grid grid-cols-2 gap-1 w-8 h-8">
                    <div className="bg-white border border-gray-800"></div>
                    <div className="bg-gray-800 border border-gray-900"></div>
                    <div className="bg-gray-800 border border-gray-900"></div>
                    <div className="bg-white border border-gray-800"></div>
                  </div>
                  <span className="font-black text-white text-sm">MENU</span>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2 space-y-2">
                {navItems.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="
                      block px-4 py-3
                      font-black text-sm
                      border-2 border-gray-800
                      transition-all duration-200
                      hover:shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                      hover:-translate-x-1 hover:-translate-y-1
                      hover:text-white
                    "
                    style={{
                      backgroundColor: item.color === 'cyan' ? '#06b6d4' :
                                     item.color === 'blue' ? '#3b82f6' :
                                     item.color === 'purple' ? '#a855f7' :
                                     item.color === 'pink' ? '#ec4899' :
                                     item.color === 'green' ? '#10b981' :
                                     item.color === 'yellow' ? '#facc15' :
                                     item.color === 'red' ? '#ef4444' : '#6b7280',
                      color: '#1f2937',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#1f2937';
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span>{item.label}</span>
                      <div className="grid grid-cols-2 gap-0 w-4 h-4">
                        <div className="bg-white/30 border border-gray-800"></div>
                        <div className="bg-gray-800/30 border border-gray-900"></div>
                        <div className="bg-gray-800/30 border border-gray-900"></div>
                        <div className="bg-white/30 border border-gray-800"></div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Pixel decoration footer */}
              <div className="bg-gray-100 p-3 border-t-4 border-gray-800">
                <div className="flex justify-center gap-1">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 border border-gray-800"
                      style={{
                        backgroundColor: ['#06b6d4', '#3b82f6', '#a855f7', '#ec4899'][i % 4],
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}