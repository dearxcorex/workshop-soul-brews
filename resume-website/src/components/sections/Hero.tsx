'use client';

import type { PersonalInfo } from '@/types/resume';
import { Mail, Phone, MapPin, ExternalLink, Github, Linkedin } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroProps {
  personalInfo: PersonalInfo;
}

export default function Hero({ personalInfo }: HeroProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const pixelColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 pt-16 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
              style={{
                backgroundColor: pixelColors[(pixelAnimation + i) % 4],
                opacity: 0.3,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-10 right-10 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
              style={{
                backgroundColor: pixelColors[(pixelAnimation + i + 2) % 4],
                opacity: 0.3,
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* 8-bit Avatar */}
          <div className="mb-8 relative">
            <div className="w-32 h-32 mx-auto relative">
              {/* Pixel art style avatar container */}
              <div className="absolute inset-0 bg-cyan-400 border-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(31,41,55,1)]">
                <div className="grid grid-cols-8 gap-0 p-2 h-full">
                  {/* Simple pixel art face */}
                  {[...Array(64)].map((_, i) => {
                    const row = Math.floor(i / 8);
                    const col = i % 8;
                    let isPixel = false;

                    // Eyes
                    if ((row === 3 && (col === 2 || col === 5)) ||
                        // Mouth
                        (row === 6 && col >= 3 && col <= 4)) {
                      isPixel = true;
                    }

                    return (
                      <div
                        key={i}
                        className={`${isPixel ? 'bg-gray-800' : 'bg-cyan-300'}`}
                      />
                    );
                  })}
                </div>
              </div>
              {/* Animated pixel border */}
              <div className="absolute -inset-2 border-2 border-yellow-400 animate-pulse"></div>
            </div>
          </div>

          {/* 8-bit styled Name */}
          <div className="mb-6">
            <h1 className="
              text-4xl sm:text-5xl md:text-6xl font-black
              text-transparent bg-clip-text
              bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400
              [text-shadow:_2px_2px_0px_rgb(31_41_55)]
              tracking-wider
              animate-pulse
            ">
              {personalInfo.name.toUpperCase()}
            </h1>
            {/* 8-bit underline */}
            <div className="mt-2 flex justify-center gap-1">
              {[...Array(personalInfo.name.length * 2)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-yellow-400 border border-gray-800"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* 8-bit styled Title */}
          <div className="mb-8">
            <h2 className="
              text-xl sm:text-2xl md:text-3xl font-black
              text-yellow-400
              [text-shadow:_2px_2px_0px_rgb(31_41_55)]
              bg-gray-800
              px-6 py-3
              border-4 border-gray-800
              shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
              inline-block
              transform rotate-2
            ">
              {personalInfo.title.toUpperCase()}
            </h2>
          </div>

          {/* 8-bit styled Summary */}
          <div className="mb-8">
            <div className="bg-white/90 backdrop-blur border-4 border-gray-800 shadow-[6px_6px_0px_0px_rgba(31,41,55,1)] p-6 transform -rotate-1">
              <p className="text-gray-800 font-mono text-lg leading-relaxed">
                {personalInfo.summary}
              </p>
            </div>
          </div>

          {/* 8-bit styled Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
            <div className="bg-cyan-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-4 transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] transition-all">
              <div className="flex items-center justify-center gap-2 text-gray-800 font-black">
                <Mail size={24} />
                <span className="font-mono text-sm">{personalInfo.email}</span>
              </div>
            </div>
            <div className="bg-pink-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-4 transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] transition-all">
              <div className="flex items-center justify-center gap-2 text-gray-800 font-black">
                <Phone size={24} />
                <span className="font-mono text-sm">{personalInfo.phone}</span>
              </div>
            </div>
            <div className="bg-yellow-400 border-4 border-gray-800 shadow-[4px_4px_0px_0px_rgba(31,41,55,1)] p-4 transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)] transition-all">
              <div className="flex items-center justify-center gap-2 text-gray-800 font-black">
                <MapPin size={24} />
                <span className="font-mono text-sm">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* 8-bit styled Social Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
            {personalInfo.website && (
              <a
                href={personalInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  bg-green-400
                  border-4 border-gray-800
                  shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                  px-6 py-4
                  font-black text-gray-800
                  transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                  transition-all
                  flex items-center gap-2
                "
              >
                <ExternalLink size={20} />
                <span>WEBSITE</span>
              </a>
            )}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  bg-gray-700
                  border-4 border-gray-800
                  shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                  px-6 py-4
                  font-black text-white
                  transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                  transition-all
                  flex items-center gap-2
                "
              >
                <Github size={20} />
                <span>GITHUB</span>
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  bg-blue-600
                  border-4 border-gray-800
                  shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                  px-6 py-4
                  font-black text-white
                  transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                  transition-all
                  flex items-center gap-2
                "
              >
                <Linkedin size={20} />
                <span>LINKEDIN</span>
              </a>
            )}
          </div>

          {/* 8-bit styled CTA Button */}
          <div className="relative">
            <a
              href="#about"
              className="
                group
                inline-block
                bg-gradient-to-r from-purple-500 to-pink-500
                border-4 border-gray-800
                shadow-[6px_6px_0px_0px_rgba(31,41,55,1)]
                px-8 py-6
                font-black text-white text-lg
                transform hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
              transition-all
              relative
              animate-bounce
            "
            >
              <span className="flex items-center gap-3">
                <span>VIEW MY RESUME</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
              {/* Pixel decoration */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-cyan-400 border-2 border-gray-800"></div>
            </a>
          </div>

          {/* Floating pixel decorations */}
          <div className="absolute top-20 right-10 flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 border-2 border-gray-800"
                style={{
                  backgroundColor: pixelColors[i],
                  animation: `bounce ${1 + i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
          <div className="absolute bottom-20 left-10 flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-6 h-6 border-2 border-gray-800"
                style={{
                  backgroundColor: pixelColors[(i + 2) % 4],
                  animation: `bounce ${1 + i * 0.2}s infinite reverse`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}