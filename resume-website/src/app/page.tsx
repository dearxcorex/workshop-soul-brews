import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Education from '@/components/sections/Education';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import { resumeData } from '@/data/resume';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header personalInfo={resumeData.personalInfo} />
      <main>
        <Hero personalInfo={resumeData.personalInfo} />
        <About personalInfo={resumeData.personalInfo} />
        <Experience experience={resumeData.experience} />
        <Skills skills={resumeData.skills} />
        <Projects projects={resumeData.projects} />
        <Education education={resumeData.education} />
        {resumeData.faq && <Faq faqSection={resumeData.faq} />}
        <Contact personalInfo={resumeData.personalInfo} />
      </main>
      <Footer personalInfo={resumeData.personalInfo} />
    </div>
  );
}
