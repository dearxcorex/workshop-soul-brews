'use client';

import type { Skill } from '@/types/resume';
import { useState, useEffect } from 'react';
import { Code, Database, Cloud, Wrench } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';
import PixelProgressBar from '@/components/ui/8bit/ProgressBar';

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const categoryIcons = {
    'Frontend': Code,
    'Backend': Database,
    'Cloud & DevOps': Cloud,
    'Tools & Others': Wrench,
  };

  const categoryColors = {
    'Frontend': 'cyan',
    'Backend': 'green',
    'Cloud & DevOps': 'purple',
    'Tools & Others': 'yellow',
  };

  const getSkillLevel = (skillName: string, index: number) => {
    // Simulate skill levels for demonstration
    const levels = [85, 90, 75, 95, 80, 88, 92, 78, 86, 83];
    return levels[index % levels.length];
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-15">
        <div className="absolute top-0 left-0 grid grid-cols-6 gap-1">
          {[...Array(36)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 border border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i) % 4],
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-0 right-0 grid grid-cols-6 gap-1">
          {[...Array(36)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 border border-gray-800"
              style={{
                backgroundColor: ['#FF6B6R', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i + 2) % 4],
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
              bg-gradient-to-r from-cyan-600 to-purple-600
              [text-shadow:_2px_2px_0px_rgb(31,41,55)]
              tracking-wider
              mb-4
              animate-pulse
            ">
              TECH SKILLS
            </h2>
            {/* 8-bit underline */}
            <div className="flex justify-center gap-1">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-purple-400 border-2 border-gray-800"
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

        <div className="max-w-5xl mx-auto">
          {/* Skill Categories Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {skills.map((skillCategory, categoryIndex) => {
              const Icon = categoryIcons[skillCategory.category as keyof typeof categoryIcons] || Code;
              const color = categoryColors[skillCategory.category as keyof typeof categoryColors] || 'cyan';

              return (
                <div
                  key={categoryIndex}
                  className="transform transition-all duration-300 hover:scale-105"
                  style={{
                    animationDelay: `${categoryIndex * 0.1}s`,
                  }}
                >
                  <PixelCard
                    variant="white"
                    shadow={true}
                    rotate={categoryIndex % 2 === 1}
                    className="mb-6"
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`
                        w-12 h-12 border-2 border-gray-800 flex items-center justify-center
                        ${color === 'cyan' ? 'bg-cyan-400' : ''}
                        ${color === 'green' ? 'bg-green-400' : ''}
                        ${color === 'purple' ? 'bg-purple-400' : ''}
                        ${color === 'yellow' ? 'bg-yellow-400' : ''}
                      `}>
                        <Icon size={24} className="text-gray-800" />
                      </div>
                      <div>
                        <h3 className="font-black text-gray-800 text-xl">
                          {skillCategory.category}
                        </h3>
                        <PixelBadge variant={color as 'cyan' | 'pink' | 'yellow' | 'purple' | 'green' | 'blue' | 'gray'} size="sm" className="mt-1">
                          {skillCategory.items.length} SKILLS
                        </PixelBadge>
                      </div>
                    </div>

                    {/* Skill Items with Progress Bars */}
                    <div className="space-y-4">
                      {skillCategory.items.slice(0, 4).map((skill, skillIndex) => (
                        <div key={skillIndex} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-gray-800 text-sm font-bold">
                              {skill}
                            </span>
                            <span className="font-black text-gray-700 text-xs">
                              {getSkillLevel(skill, categoryIndex * 4 + skillIndex)}%
                            </span>
                          </div>
                          <PixelProgressBar
                            value={getSkillLevel(skill, categoryIndex * 4 + skillIndex)}
                            variant={color as 'cyan' | 'pink' | 'yellow' | 'purple' | 'green' | 'blue'}
                            size="sm"
                            showValue={false}
                          />
                        </div>
                      ))}
                    </div>

                    {/* More skills indicator */}
                    {skillCategory.items.length > 4 && (
                      <div className="mt-4 text-center">
                        <PixelBadge variant="gray" size="sm">
                          +{skillCategory.items.length - 4} MORE
                        </PixelBadge>
                      </div>
                    )}

                    {/* 8-bit decoration */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
                  </PixelCard>
                </div>
              );
            })}
          </div>

          {/* Skill Tags Grid */}
          <div className="bg-white/90 backdrop-blur border-4 border-gray-800 shadow-[8px_8px_0px_0px_rgba(31,41,55,1)] p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-400 border-2 border-gray-800 flex items-center justify-center">
                <span className="text-white font-black text-xs">ALL</span>
              </div>
              <h4 className="font-black text-gray-800 text-xl">
                COMPLETE SKILL SET
              </h4>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.flatMap((category) => category.items).map((skill, index) => (
                <PixelBadge
                  key={index}
                  variant={['cyan', 'pink', 'yellow', 'green', 'blue', 'purple'][index % 6] as 'cyan' | 'pink' | 'yellow' | 'purple' | 'green' | 'blue' | 'gray'}
                  size="sm"
                  className="transform hover:scale-110 transition-transform"
                  style={{
                    animationDelay: `${index * 0.05}s`,
                  }}
                >
                  {skill}
                </PixelBadge>
              ))}
            </div>

            {/* Animated pixel border */}
            <div className="mt-6 flex justify-center gap-1">
              {[...Array(8)].map((_, i) => (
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
        </div>

        {/* Floating pixel decorations */}
        <div className="absolute top-20 right-20 flex gap-1">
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
        <div className="absolute bottom-20 left-20 flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#96CEB4', '#FF6B6B', '#4ECDC4', '#45B7D1'][i],
                animation: `bounce ${1 + i * 0.2}s infinite reverse`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}