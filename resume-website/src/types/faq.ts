export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FAQSection {
  title: string;
  description?: string;
  faqs: FAQ[];
}