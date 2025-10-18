'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import type { FAQSection } from '@/types/faq';

interface FaqProps {
  faqSection: FAQSection;
}

export default function Faq({ faqSection }: FaqProps) {
  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {faqSection.title}
          </h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
          {faqSection.description && (
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {faqSection.description}
            </p>
          )}
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion.Root
            type="single"
            collapsible
            className="space-y-4"
          >
            {faqSection.faqs.map((faq) => (
              <Accordion.Item
                key={faq.id}
                value={faq.id}
                className="group"
              >
                <Accordion.Trigger className="w-full">
                  <div className="
                    relative
                    bg-white
                    border-4 border-gray-800
                    shadow-[4px_4px_0px_0px_rgba(31,41,55,1)]
                    hover:shadow-[6px_6px_0px_0px_rgba(31,41,55,1)]
                    transition-all duration-200
                    rounded-none
                    p-4
                    text-left
                    flex items-center justify-between
                    cursor-pointer
                    group-hover:bg-purple-50
                  ">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-8 h-8 bg-purple-600 border-2 border-gray-800 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">Q</span>
                      </div>
                      <span className="font-bold text-gray-900 text-lg">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className="
                        w-6 h-6
                        text-gray-700
                        transition-transform duration-200
                        group-data-[state=open]:rotate-180
                        flex-shrink-0
                      "
                    />
                  </div>
                </Accordion.Trigger>

                <Accordion.Content className="overflow-hidden">
                  <div className="
                    bg-gray-50
                    border-l-4 border-r-4 border-b-4 border-gray-800
                    shadow-[2px_2px_0px_0px_rgba(31,41,55,1)]
                    p-4
                    mt-[-4px]
                  ">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-600 border-2 border-gray-800 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">A</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>

        {/* 8-bit decorative elements */}
        <div className="mt-12 flex justify-center gap-4">
          <div className="w-8 h-8 bg-purple-600 border-2 border-gray-800 animate-bounce"></div>
          <div className="w-8 h-8 bg-blue-600 border-2 border-gray-800 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-8 h-8 bg-pink-600 border-2 border-gray-800 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </section>
  );
}