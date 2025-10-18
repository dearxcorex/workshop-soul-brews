'use client';

import type { Education } from '@/types/resume';
import { useState, useEffect } from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';
import PixelProgressBar from '@/components/ui/8bit/ProgressBar';

interface EducationProps {
  education: Education[];
}

export default function Education({ education }: EducationProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }).toUpperCase();
  };

  // 8-bit graduation cap pixel art
  const renderGraduationCap = () => (
    <div className="grid grid-cols-8 gap-0 w-16 h-16">
      {/* Cap top - square shape */}
      {[0,1,2,3,8,9,10,11].map(i => (
        <div key={`cap-${i}`} className="bg-gray-800 border border-gray-900"></div>
      ))}
      {/* Cap brim */}
      {[4,5,6,7,12,13,14,15].map(i => (
        <div key={`brim-${i}`} className="bg-gray-700 border border-gray-900"></div>
      ))}
      {/* Tassel */}
      {[16].map(i => (
        <div key={`tassel-${i}`} className="bg-yellow-400 border border-gray-900"></div>
      ))}
      {/* Empty spaces */}
      {[17,18,19,20,21,22,23].map(i => (
        <div key={`empty-${i}`} className="bg-transparent"></div>
      ))}
    </div>
  );

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-15">
        <div className="absolute top-10 right-10 grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
              style={{
                backgroundColor: ['#4ECDC4', '#45B7D1', '#96CEB4', '#FF6B6B'][(pixelAnimation + i) % 4],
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
                backgroundColor: ['#4ECDC4', '#45B7D1', '#96CEB4', '#FF6B6R'][(pixelAnimation + i + 2) % 4],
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
              bg-gradient-to-r from-green-600 to-blue-600
              [text-shadow:_2px_2px_0px_rgb(31,41,55)]
              tracking-wider
              mb-4
              animate-pulse
            ">
              ACADEMIC JOURNEY
            </h2>
            {/* 8-bit underline */}
            <div className="flex justify-center gap-1">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-green-400 border-2 border-gray-800"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            {/* Pixel decorations */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-400 border-2 border-gray-800"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-yellow-400 border-2 border-gray-800"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Education Cards */}
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={edu.id}
                className="transform transition-all duration-300 hover:scale-105"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <PixelCard
                  variant="white"
                  shadow={true}
                  rotate={index % 2 === 1}
                  className="relative"
                >
                  {/* Institution Header */}
                  <div className="flex items-start gap-4 mb-6">
                    {/* 8-bit Graduation Cap */}
                    <div className="border-2 border-gray-800 p-2 bg-gray-100">
                      <div className="relative">
                        <div className="grid grid-cols-8 gap-0 w-16 h-16">
                          {/* Cap top */}
                          {[0,1,2,3,8,9,10,11].map(i => (
                            <div key={`cap-${i}`} className="bg-gray-800 border border-gray-900"></div>
                          ))}
                          {/* Cap brim */}
                          {[4,5,6,7,12,13,14,15].map(i => (
                            <div key={`brim-${i}`} className="bg-gray-700 border border-gray-900"></div>
                          ))}
                          {/* Tassel */}
                          {[16].map(i => (
                            <div key={`tassel-${i}`} className="bg-yellow-400 border border-gray-900 animate-pulse"></div>
                          ))}
                          {/* Empty spaces */}
                          {[17,18,19,20,21,22,23].map(i => (
                            <div key={`empty-${i}`} className="bg-transparent"></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-black text-gray-800 text-xl mb-2">
                        {edu.institution}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen size={16} className="text-gray-700" />
                        <div className="font-bold text-gray-700">
                          {edu.degree} in {edu.field}
                        </div>
                      </div>
                      <PixelBadge variant="blue" size="sm">
                        DEGREE #{index + 1}
                      </PixelBadge>
                    </div>

                    {/* GPA Badge */}
                    {edu.gpa && (
                      <div className="bg-green-400 border-2 border-gray-800 p-3">
                        <div className="text-center">
                          <div className="font-black text-gray-800 text-xs">GPA</div>
                          <div className="font-black text-gray-800 text-lg">
                            {edu.gpa}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Timeline & Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    <div className="bg-blue-50 border-2 border-gray-800 p-3">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-700" />
                        <div>
                          <div className="font-black text-gray-700 text-xs">EDUCATION PERIOD</div>
                          <div className="font-mono text-gray-800 text-sm">
                            {formatDate(edu.startDate)} - {edu.endDate ? formatDate(edu.endDate) : 'PRESENT'}
                          </div>
                        </div>
                      </div>
                    </div>
                    {edu.location && (
                      <div className="bg-yellow-50 border-2 border-gray-800 p-3">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-gray-700" />
                          <div>
                            <div className="font-black text-gray-700 text-xs">LOCATION</div>
                            <div className="font-mono text-gray-800 text-sm">
                              {edu.location}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Academic Progress */}
                  {edu.gpa && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <GraduationCap size={16} className="text-gray-700" />
                        <span className="font-black text-gray-700 text-xs">ACADEMIC PERFORMANCE</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-gray-800 text-sm">Overall GPA</span>
                          <span className="font-black text-gray-700 text-xs">{edu.gpa}</span>
                        </div>
                        <PixelProgressBar
                          value={parseFloat(edu.gpa) * 25} // Convert 4.0 scale to 100%
                          variant="green"
                          size="sm"
                          showValue={false}
                        />
                      </div>
                    </div>
                  )}

                  {/* Achievements */}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Award size={16} className="text-gray-700" />
                        <span className="font-black text-gray-700 text-xs">ACHIEVEMENTS</span>
                      </div>
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <div className="w-4 h-4 bg-yellow-400 border border-gray-800 flex-shrink-0 mt-0.5">
                              <div className="w-full h-full flex items-center justify-center">
                                <span className="text-gray-800 font-black text-xs">★</span>
                              </div>
                            </div>
                            <span className="font-mono text-gray-700 text-sm leading-relaxed">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 8-bit decoration */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 border-2 border-gray-800 animate-pulse"></div>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
                </PixelCard>
              </div>
            ))}
          </div>

          {/* Academic Summary */}
          <div className="mt-12">
            <PixelCard variant="white" shadow={true} rotate={true} className="relative">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 border-2 border-gray-800 flex items-center justify-center">
                    <GraduationCap size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-800 text-xl">
                      ACADEMIC SUMMARY
                    </h4>
                    <p className="font-mono text-gray-700 text-sm">
                      {education.length} {education.length === 1 ? 'Degree' : 'Degrees'} • Strong Foundation
                    </p>
                  </div>
                </div>

                {/* Academic Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 border-2 border-gray-800 p-3 text-center">
                    <div className="font-black text-gray-800 text-2xl mb-1">
                      {education.reduce((sum, edu) => sum + (parseFloat(edu.gpa || '0') || 0), 0) / education.length}
                    </div>
                    <div className="font-black text-gray-700 text-xs">AVERAGE GPA</div>
                  </div>
                  <div className="bg-blue-50 border-2 border-gray-800 p-3 text-center">
                    <div className="font-black text-gray-800 text-2xl mb-1">
                      {education.reduce((sum, edu) => sum + (edu.achievements?.length || 0), 0)}
                    </div>
                    <div className="font-black text-gray-700 text-xs">ACHIEVEMENTS</div>
                  </div>
                  <div className="bg-yellow-50 border-2 border-gray-800 p-3 text-center">
                    <div className="font-black text-gray-800 text-2xl mb-1">
                      100%
                    </div>
                    <div className="font-black text-gray-700 text-xs">COMPLETION</div>
                  </div>
                </div>

                {/* Animated pixel border */}
                <div className="mt-4 flex justify-center gap-1">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 bg-gradient-to-r from-green-400 to-blue-400 border border-gray-800"
                      style={{
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>

                {/* 8-bit decoration */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
              </div>
            </PixelCard>
          </div>
        </div>

        {/* Floating pixel decorations */}
        <div className="absolute top-20 left-20 flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#4ECDC4', '#45B7D1', '#96CEB4', '#FF6B6B'][i],
                animation: `bounce ${1 + i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-20 right-20 flex gap-1">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i],
                animation: `bounce ${1 + i * 0.2}s infinite reverse`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}