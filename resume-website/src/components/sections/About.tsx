'use client';

import type { PersonalInfo } from '@/types/resume';
import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';

interface AboutProps {
  personalInfo: PersonalInfo;
}

export default function About({ personalInfo }: AboutProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: '5+', label: 'YEARS EXPERIENCE', color: 'cyan', icon: '📅' },
    { value: '50+', label: 'PROJECTS DONE', color: 'green', icon: '🚀' },
    { value: '10+', label: 'TECHNOLOGIES', color: 'yellow', icon: '💻' },
    { value: '100%', label: 'HAPPY CLIENTS', color: 'pink', icon: '😊' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-20 left-20 grid grid-cols-3 gap-1">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-6 h-6 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i) % 4],
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-20 right-20 grid grid-cols-3 gap-1">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-6 h-6 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i + 2) % 4],
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 8-bit Header */}
        <div className="text-center mb-16">
          <div className="inline-block relative">
            <h2 className="
              text-3xl sm:text-4xl md:text-5xl font-black
              text-transparent bg-clip-text
              bg-gradient-to-r from-purple-600 to-pink-600
              [text-shadow:_2px_2px_0px_rgb(31,41,55)]
              tracking-wider
              mb-4
              animate-pulse
            ">
              ABOUT ME
            </h2>
            {/* 8-bit underline */}
            <div className="flex justify-center gap-1">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-yellow-400 border-2 border-gray-800"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            {/* Pixel decorations */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 border-2 border-gray-800"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-pink-400 border-2 border-gray-800"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* 8-bit Summary Card */}
            <div>
              <PixelCard variant="white" shadow={true} rotate={true} className="mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-purple-600 border-2 border-gray-800 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">ME</span>
                    </div>
                    <PixelBadge variant="purple" size="sm">SUMMARY</PixelBadge>
                  </div>
                  <p className="font-mono text-gray-800 leading-relaxed">
                    {personalInfo.summary}
                  </p>
                </div>
              </PixelCard>

              {/* 8-bit Contact Info */}
              <div className="space-y-3">
                <div className="bg-cyan-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-3">
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="text-gray-800" />
                    <div>
                      <div className="font-black text-gray-800 text-xs">EMAIL</div>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="font-mono text-gray-800 hover:text-gray-600 transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-3">
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-gray-800" />
                    <div>
                      <div className="font-black text-gray-800 text-xs">PHONE</div>
                      <span className="font-mono text-gray-800">{personalInfo.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-3">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-gray-800" />
                    <div>
                      <div className="font-black text-gray-800 text-xs">LOCATION</div>
                      <span className="font-mono text-gray-800">{personalInfo.location}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-3">
                  <div className="flex items-center gap-3">
                    <Briefcase size={20} className="text-gray-800" />
                    <div>
                      <div className="font-black text-gray-800 text-xs">ROLE</div>
                      <span className="font-mono text-gray-800">{personalInfo.title}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 8-bit Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`
                    border-4 border-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)]
                    transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                    transition-all duration-200
                    p-6
                    text-center
                    ${stat.color === 'cyan' ? 'bg-cyan-400' : ''}
                    ${stat.color === 'green' ? 'bg-green-400' : ''}
                    ${stat.color === 'yellow' ? 'bg-yellow-400' : ''}
                    ${stat.color === 'pink' ? 'bg-pink-400' : ''}
                  `}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="text-4xl font-black text-gray-800 mb-2 animate-pulse">
                    {stat.value}
                  </div>
                  <div className="font-black text-gray-800 text-xs leading-tight">
                    {stat.label}
                  </div>
                  <div className="text-2xl mt-2">{stat.icon}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating pixel decorations */}
        <div className="absolute top-10 right-10 flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i],
                animation: `bounce ${1 + i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}