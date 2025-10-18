'use client';

import type { Experience as ExperienceType } from '@/types/resume';
import { useState, useEffect } from 'react';
import { Calendar, MapPin, Building, Briefcase } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';
import { Timeline, TimelineItem } from '@/components/ui/8bit/Timeline';

interface ExperienceProps {
  experience: ExperienceType[];
}

export default function Experience({ experience }: ExperienceProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }).toUpperCase();
  };

  const companyColors = ['cyan', 'pink', 'yellow', 'green', 'blue', 'purple'];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-15">
        <div className="absolute top-10 right-10 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i) % 4],
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-10 left-10 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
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
              bg-gradient-to-r from-blue-600 to-purple-600
              [text-shadow:_2px_2px_0px_rgb(31,41,55)]
              tracking-wider
              mb-4
              animate-pulse
            ">
              WORK HISTORY
            </h2>
            {/* 8-bit underline */}
            <div className="flex justify-center gap-1">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-blue-400 border-2 border-gray-800"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            {/* Pixel decorations */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 border-2 border-gray-800"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-400 border-2 border-gray-800"></div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <Timeline variant="center">
            {experience.map((job, index) => (
              <TimelineItem key={job.id}>
                <div className={`
                  relative
                  ${index % 2 === 0 ? 'md:mr-auto md:ml-16' : 'md:ml-auto md:mr-16'}
                  ${index !== experience.length - 1 ? 'mb-12' : ''}
                `}>
                  {/* 8-bit Job Card */}
                  <PixelCard
                    variant="white"
                    shadow={true}
                    rotate={index % 2 === 1}
                    className={`
                      transform transition-all duration-300
                      hover:scale-105
                      ${index % 2 === 1 ? 'md:transform md:rotate-1' : 'md:transform md:-rotate-1'}
                    `}
                  >
                    {/* Company Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-12 h-12 border-2 border-gray-800 flex items-center justify-center
                          ${companyColors[index % companyColors.length] === 'cyan' ? 'bg-cyan-400' : ''}
                          ${companyColors[index % companyColors.length] === 'pink' ? 'bg-pink-400' : ''}
                          ${companyColors[index % companyColors.length] === 'yellow' ? 'bg-yellow-400' : ''}
                          ${companyColors[index % companyColors.length] === 'green' ? 'bg-green-400' : ''}
                          ${companyColors[index % companyColors.length] === 'blue' ? 'bg-blue-600' : ''}
                          ${companyColors[index % companyColors.length] === 'purple' ? 'bg-purple-400' : ''}
                        `}>
                          <Building size={24} className="text-gray-800" />
                        </div>
                        <div>
                          <h3 className="font-black text-gray-800 text-lg">
                            {job.position}
                          </h3>
                          <div className="font-bold text-gray-700">
                            {job.company}
                          </div>
                        </div>
                      </div>
                      <PixelBadge
                        variant={companyColors[index % companyColors.length] as 'cyan' | 'pink' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray'}
                        size="sm"
                      >
                        JOB #{index + 1}
                      </PixelBadge>
                    </div>

                    {/* Date & Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      <div className="bg-gray-100 border-2 border-gray-800 p-2">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-gray-700" />
                          <div>
                            <div className="font-black text-gray-700 text-xs">PERIOD</div>
                            <div className="font-mono text-gray-800 text-sm">
                              {formatDate(job.startDate)} - {job.endDate ? formatDate(job.endDate) : 'PRESENT'}
                            </div>
                          </div>
                        </div>
                      </div>
                      {job.location && (
                        <div className="bg-gray-100 border-2 border-gray-800 p-2">
                          <div className="flex items-center gap-2">
                            <MapPin size={16} className="text-gray-700" />
                            <div>
                              <div className="font-black text-gray-700 text-xs">LOCATION</div>
                              <div className="font-mono text-gray-800 text-sm">
                                {job.location}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase size={16} className="text-gray-700" />
                        <span className="font-black text-gray-700 text-xs">RESPONSIBILITIES</span>
                      </div>
                      <ul className="space-y-2">
                        {job.description.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="w-4 h-4 bg-blue-400 border border-gray-800 flex-shrink-0 mt-0.5">
                              <div className="w-full h-full bg-gray-800 opacity-50"></div>
                            </div>
                            <span className="font-mono text-gray-700 text-sm leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    {job.technologies && job.technologies.length > 0 && (
                      <div>
                        <div className="font-black text-gray-700 text-xs mb-2">TECH STACK</div>
                        <div className="flex flex-wrap gap-1">
                          {job.technologies.map((tech, idx) => (
                            <PixelBadge
                              key={idx}
                              variant="gray"
                              size="sm"
                              className="text-xs"
                            >
                              {tech}
                            </PixelBadge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 8-bit decoration */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
                  </PixelCard>
                </div>
              </TimelineItem>
            ))}
          </Timeline>
        </div>

        {/* Floating pixel decorations */}
        <div className="absolute top-10 left-10 flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1'][i],
                animation: `bounce ${1 + i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-10 right-10 flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#96CEB4', '#FF6B6B', '#4ECDC4'][i],
                animation: `bounce ${1 + i * 0.2}s infinite reverse`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}