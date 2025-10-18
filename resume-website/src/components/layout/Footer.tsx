'use client';

import { useState, useEffect } from 'react';
import type { PersonalInfo } from '@/types/resume';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import PixelButton from '@/components/ui/8bit/Button';
import PixelCard from '@/components/ui/8bit/Card';

interface FooterProps {
  personalInfo: PersonalInfo;
}

export default function Footer({ personalInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 8-bit envelope icon for email
  const render8BitEnvelope = () => (
    <div className="grid grid-cols-3 gap-0 w-6 h-6">
      {[0,1,2,3,5,6,7,8].map(i => (
        <div key={i} className="bg-white border border-gray-900"></div>
      ))}
      <div className="col-start-1 col-end-4 row-start-2 border-t-2 border-gray-900"></div>
    </div>
  );

  // 8-bit GitHub cat icon
  const render8BitGitHub = () => (
    <div className="grid grid-cols-3 gap-0 w-6 h-6">
      {[0,2,3,5,6,8].map(i => (
        <div key={i} className="bg-white border border-gray-900"></div>
      ))}
      {[1,4,7].map(i => (
        <div key={i} className="bg-gray-900"></div>
      ))}
    </div>
  );

  // 8-bit LinkedIn icon
  const render8BitLinkedIn = () => (
    <div className="grid grid-cols-3 gap-0 w-6 h-6">
      {[0,1,2,3,5,6,7,8].map(i => (
        <div key={i} className="bg-white border border-gray-900"></div>
      ))}
      <div className="col-start-2 row-start-2 bg-blue-600 border border-gray-900"></div>
    </div>
  );

  // 8-bit external link icon
  const render8BitExternalLink = () => (
    <div className="grid grid-cols-3 gap-0 w-6 h-6">
      {[0,1,2,3,6,7,8].map(i => (
        <div key={i} className="bg-white border border-gray-900"></div>
      ))}
      {[4,5].map(i => (
        <div key={i} className="bg-gray-900"></div>
      ))}
    </div>
  );

  const socialLinks = [
    {
      name: 'EMAIL',
      href: `mailto:${personalInfo.email}`,
      icon: render8BitEnvelope,
      color: 'red',
      available: !!personalInfo.email,
    },
    {
      name: 'GITHUB',
      href: personalInfo.github,
      icon: render8BitGitHub,
      color: 'gray',
      available: !!personalInfo.github,
    },
    {
      name: 'LINKEDIN',
      href: personalInfo.linkedin,
      icon: render8BitLinkedIn,
      color: 'blue',
      available: !!personalInfo.linkedin,
    },
    {
      name: 'WEBSITE',
      href: personalInfo.website,
      icon: render8BitExternalLink,
      color: 'green',
      available: !!personalInfo.website,
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-10 left-10 grid grid-cols-6 gap-1">
          {[...Array(36)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 border border-gray-700"
              style={{
                backgroundColor: ['#06b6d4', '#3b82f6', '#a855f7', '#ec4899', '#10b981', '#facc15'][(pixelAnimation + i) % 6],
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-10 right-10 grid grid-cols-6 gap-1">
          {[...Array(36)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 border border-gray-700"
              style={{
                backgroundColor: ['#ec4899', '#10b981', '#facc15', '#06b6d4', '#3b82f6', '#a855f7'][(pixelAnimation + i + 3) % 6],
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16">
        <div className="text-center">
          {/* 8-bit Footer Header */}
          <PixelCard variant="white" shadow={true} className="inline-block mb-8">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-400 border-2 border-gray-800 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-0 w-6 h-6">
                    <div className="bg-white border border-gray-800"></div>
                    <div className="bg-gray-800 border border-gray-900"></div>
                    <div className="bg-gray-800 border border-gray-900"></div>
                    <div className="bg-white border border-gray-800"></div>
                  </div>
                </div>
                <div>
                  <h3 className="font-black text-gray-800 text-xl mb-1">
                    {personalInfo.name.toUpperCase()}
                  </h3>
                  <p className="font-mono text-gray-700 text-sm">
                    {personalInfo.title}
                  </p>
                </div>
              </div>

              {/* Animated pixel border */}
              <div className="flex justify-center gap-1">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-purple-400 border border-gray-800"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </PixelCard>

          {/* 8-bit Social Links Grid */}
          <div className="flex justify-center items-center gap-4 mb-12">
            {socialLinks.filter(link => link.available).map((link, index) => (
              <div
                key={link.name}
                className="transform hover:scale-110 transition-all duration-200"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <a
                  href={link.href}
                  target={link.name !== 'EMAIL' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`
                    relative p-4
                    border-4 border-gray-800
                    shadow-[6px_6px_0px_0px_rgba(31,41,55,1)]
                    transition-all duration-200
                    hover:shadow-[3px_3px_0px_0px_rgba(31,41,55,1)]
                    hover:translate-x-3 hover:translate-y-3
                    group
                  `}
                  style={{
                    backgroundColor: link.color === 'red' ? '#ef4444' :
                                   link.color === 'gray' ? '#6b7280' :
                                   link.color === 'blue' ? '#3b82f6' :
                                   link.color === 'green' ? '#10b981' : '#06b6d4',
                  }}
                  aria-label={link.name}
                >
                  <div className="text-white">
                    {link.icon()}
                  </div>
                  {/* Hover text */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs font-black px-2 py-1 border-2 border-gray-900 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {link.name}
                  </div>
                  {/* Pixel decoration */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
                </a>
              </div>
            ))}
          </div>

          {/* 8-bit Copyright Section */}
          <PixelCard variant="white" shadow={true} className="inline-block">
            <div className="p-6">
              <div className="border-t-4 border-gray-800 pt-6">
                <p className="font-black text-gray-800 text-sm mb-2">
                  © {currentYear} {personalInfo.name.toUpperCase()} • ALL RIGHTS RESERVED
                </p>
                <p className="font-mono text-gray-700 text-xs mb-4">
                  BUILT WITH NEXT.JS • TYPESCRIPT • TAILWIND CSS
                </p>

                {/* 8-bit tech stack badges */}
                <div className="flex justify-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-gray-800 text-white font-black text-xs border-2 border-gray-900">
                    NEXT.JS
                  </div>
                  <div className="px-3 py-1 bg-blue-600 text-white font-black text-xs border-2 border-gray-900">
                    TYPESCRIPT
                  </div>
                  <div className="px-3 py-1 bg-cyan-500 text-white font-black text-xs border-2 border-gray-900">
                    TAILWIND
                  </div>
                </div>

                {/* Animated pixel footer */}
                <div className="flex justify-center gap-1">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 border border-gray-800"
                      style={{
                        backgroundColor: ['#06b6d4', '#3b82f6', '#a855f7', '#ec4899', '#10b981', '#facc15'][i % 6],
                        animationDelay: `${i * 0.05}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </PixelCard>
        </div>
      </div>

      {/* Floating pixel decorations */}
      <div className="absolute top-20 right-20 flex gap-1">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 border-2 border-gray-700"
            style={{
              backgroundColor: ['#06b6d4', '#3b82f6', '#a855f7', '#ec4899'][i],
              animation: `bounce ${1 + i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="absolute bottom-20 left-20 flex gap-1">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 border-2 border-gray-700"
            style={{
              backgroundColor: ['#10b981', '#facc15', '#06b6d4', '#3b82f6'][i],
              animation: `bounce ${1 + i * 0.2}s infinite reverse`,
            }}
          />
        ))}
      </div>
    </footer>
  );
}