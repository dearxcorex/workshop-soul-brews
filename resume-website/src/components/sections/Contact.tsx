'use client';

import type { PersonalInfo } from '@/types/resume';
import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Github, Linkedin, Send, MessageSquare } from 'lucide-react';
import PixelCard from '@/components/ui/8bit/Card';
import PixelBadge from '@/components/ui/8bit/Badge';
import PixelButton from '@/components/ui/8bit/Button';

interface ContactProps {
  personalInfo: PersonalInfo;
}

export default function Contact({ personalInfo }: ContactProps) {
  const [pixelAnimation, setPixelAnimation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPixelAnimation((prev) => (prev + 1) % 4);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
            CONTACT
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <PixelCard variant="white" shadow={true} className="relative">
            <div className="p-6">
              <div className="text-center">
                <h4 className="font-black text-gray-800 text-xl mb-4">
                  READY TO CONNECT
                </h4>
                <p className="font-mono text-gray-700 text-sm mb-6">
                  I&apos;m always interested in hearing about new projects and opportunities.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-indigo-50 border-2 border-gray-800 p-3">
                    <div className="text-center">
                      <div className="font-black text-gray-800 text-2xl mb-1">24/7</div>
                      <div className="font-black text-gray-700 text-xs">RESPONSE TIME</div>
                    </div>
                  </div>
                  <div className="bg-purple-50 border-2 border-gray-800 p-3">
                    <div className="text-center">
                      <div className="font-black text-gray-800 text-2xl mb-1">FAST</div>
                      <div className="font-black text-gray-700 text-xs">REPLY SPEED</div>
                    </div>
                  </div>
                  <div className="bg-pink-50 border-2 border-gray-800 p-3">
                    <div className="text-center">
                      <div className="font-black text-gray-800 text-2xl mb-1">100%</div>
                      <div className="font-black text-gray-700 text-xs">FOCUS</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PixelCard>
        </div>
      </div>
    </section>
  );
}