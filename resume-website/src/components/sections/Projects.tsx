'use client';

import type { Project } from '@/types/resume';
import { useState, useEffect } from 'react';
import { ExternalLink, Github, Calendar, Code, Zap } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';
import PixelButton from '@/components/ui/8bit/Button';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 700);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' }).toUpperCase();
  };

  const projectColors = ['cyan', 'pink', 'yellow', 'green', 'blue', 'purple'];
  const projectIcons = ['🚀', '💻', '🎮', '📱', '🌐', '⚡'];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-pink-50 to-yellow-50 relative overflow-hidden">
      {/* 8-bit background decorations */}
      <div className="absolute inset-0 overflow-hidden opacity-15">
        <div className="absolute top-10 left-10 grid grid-cols-5 gap-1">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][(pixelAnimation + i) % 4],
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-10 right-10 grid grid-cols-5 gap-1">
          {[...Array(25)].map((_, i) => (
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
              bg-gradient-to-r from-pink-600 to-yellow-600
              [text-shadow:_2px_2px_0px_rgb(31,41,55)]
              tracking-wider
              mb-4
              animate-pulse
            ">
              PROJECT SHOWCASE
            </h2>
            {/* 8-bit underline */}
            <div className="flex justify-center gap-1">
              {[...Array(14)].map((_, i) => (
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
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-pink-400 border-2 border-gray-800"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-cyan-400 border-2 border-gray-800"></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="transform transition-all duration-300 hover:scale-105"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <PixelCard
                  variant="white"
                  shadow={true}
                  rotate={index % 2 === 1}
                  className="h-full"
                >
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-12 h-12 border-2 border-gray-800 flex items-center justify-center text-2xl
                        ${projectColors[index % projectColors.length] === 'cyan' ? 'bg-cyan-400' : ''}
                        ${projectColors[index % projectColors.length] === 'pink' ? 'bg-pink-400' : ''}
                        ${projectColors[index % projectColors.length] === 'yellow' ? 'bg-yellow-400' : ''}
                        ${projectColors[index % projectColors.length] === 'green' ? 'bg-green-400' : ''}
                        ${projectColors[index % projectColors.length] === 'blue' ? 'bg-blue-600' : ''}
                        ${projectColors[index % projectColors.length] === 'purple' ? 'bg-purple-400' : ''}
                      `}>
                        {projectIcons[index % projectIcons.length]}
                      </div>
                      <div>
                        <h3 className="font-black text-gray-800 text-lg mb-1">
                          {project.name}
                        </h3>
                        <PixelBadge
                          variant={projectColors[index % projectColors.length] as 'cyan' | 'pink' | 'yellow' | 'green' | 'blue' | 'purple' | 'gray'}
                          size="sm"
                        >
                          PROJECT #{index + 1}
                        </PixelBadge>
                      </div>
                    </div>
                  </div>

                  {/* Project Image Placeholder */}
                  <div className="mb-4">
                    <div className={`
                      w-full h-32 border-4 border-gray-800 relative overflow-hidden
                      ${projectColors[index % projectColors.length] === 'cyan' ? 'bg-cyan-100' : ''}
                      ${projectColors[index % projectColors.length] === 'pink' ? 'bg-pink-100' : ''}
                      ${projectColors[index % projectColors.length] === 'yellow' ? 'bg-yellow-100' : ''}
                      ${projectColors[index % projectColors.length] === 'green' ? 'bg-green-100' : ''}
                      ${projectColors[index % projectColors.length] === 'blue' ? 'bg-blue-100' : ''}
                      ${projectColors[index % projectColors.length] === 'purple' ? 'bg-purple-100' : ''}
                    `}>
                      {/* Pixel art pattern */}
                      <div className="absolute inset-0 grid grid-cols-8 gap-0 opacity-20">
                        {[...Array(64)].map((_, i) => (
                          <div
                            key={i}
                            className={`
                              ${i % 3 === 0 ? 'bg-gray-800' : ''}
                              ${i % 3 === 1 ? 'bg-gray-600' : ''}
                              ${i % 3 === 2 ? 'bg-gray-400' : ''}
                            `}
                          />
                        ))}
                      </div>
                      {/* Code icon overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Code size={32} className="text-gray-600 opacity-50" />
                      </div>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="mb-4">
                    <p className="font-mono text-gray-700 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Timeline */}
                  <div className="bg-gray-100 border-2 border-gray-800 p-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-700" />
                      <div>
                        <div className="font-black text-gray-700 text-xs">PROJECT PERIOD</div>
                        <div className="font-mono text-gray-800 text-sm">
                          {formatDate(project.startDate)} - {project.endDate ? formatDate(project.endDate) : 'ONGOING'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap size={16} className="text-gray-700" />
                      <span className="font-black text-gray-700 text-xs">TECH STACK</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <PixelBadge
                          key={idx}
                          variant="gray"
                          size="sm"
                          className="text-xs"
                        >
                          {tech}
                        </PixelBadge>
                      ))}
                      {project.technologies.length > 3 && (
                        <PixelBadge variant="blue" size="sm" className="text-xs">
                          +{project.technologies.length - 3}
                        </PixelBadge>
                      )}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <PixelButton
                        href={project.githubUrl}
                        variant="gray"
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <Github size={16} />
                        <span>CODE</span>
                      </PixelButton>
                    )}
                    {project.liveUrl && (
                      <PixelButton
                        href={project.liveUrl}
                        variant="primary"
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <ExternalLink size={16} />
                        <span>LIVE</span>
                      </PixelButton>
                    )}
                  </div>

                  {/* 8-bit decoration */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 border-2 border-gray-800 animate-pulse"></div>
                </PixelCard>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 mb-8 relative z-10">
            <PixelCard variant="white" shadow={true} className="inline-block">
              <div className="p-6 pb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-yellow-400 border-2 border-gray-800 flex items-center justify-center">
                    <Zap size={24} className="text-gray-800" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-800 text-lg">
                      SEE MORE PROJECTS
                    </h4>
                    <p className="font-mono text-gray-700 text-sm">
                      Check out my GitHub for the complete portfolio
                    </p>
                  </div>
                </div>
                <div className="mt-8 pt-2 border-t-2 border-gray-200">
                  <PixelButton
                    href="https://github.com/johndoe"
                    variant="green"
                    size="lg"
                    className="w-full transform hover:scale-105 transition-transform"
                  >
                    <span className="flex items-center gap-2">
                      <Github size={20} />
                      <span>VIEW ALL PROJECTS</span>
                    </span>
                  </PixelButton>
                </div>
              </div>
            </PixelCard>
          </div>
        </div>

        {/* Floating pixel decorations */}
        <div className="absolute top-10 right-10 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFD93D'][i],
                animation: `bounce ${1 + i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-20 left-10 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-4 border-2 border-gray-800"
              style={{
                backgroundColor: ['#6BCF7F', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i],
                animation: `bounce ${1 + i * 0.2}s infinite reverse`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}