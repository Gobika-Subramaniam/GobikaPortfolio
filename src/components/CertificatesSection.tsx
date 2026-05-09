import { useState, useEffect, useRef } from 'react';
import { Award, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { Button } from '@/components/ui/button';

import DeloitteCertificate from "@/assets/images/DeloitteCertificate.png";
import AIPoweredCyberSecurityDefense from "@/assets/images/AI Powered Cyber Security Defense.jpg";
import FullStackusingAI from "@/assets/images/Full Stack using AI.jpg";     
import UIUXCourseCertificate from "@/assets/images/UIUX Course Certificate.jpg";     
import NPTEL_Certificate from "@/assets/images/NPTEL_Certificate.jpg";     
import UXandUIDesigningwithColorTheory from "@/assets/images/UX and UI - Designing with Color Theory.jpg";     


const CertificatesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Certificates + Design Projects
  const certificates = [
    {
  id: 1,
  title: 'Data Analytics Job Simulation',
  organization: 'Deloitte (via Forage)',
  date: 'February 4, 2026',
  description:
    'Certificate of Completion for the Data Analytics Job Simulation, where I worked on data analysis and forensic technology tasks using real-world business scenarios.',
  type: 'Completion',
  image: DeloitteCertificate,
},
  {
    id: 2,
    title: 'Full Stack using AI',
    organization: 'NoviTech R&D Private Limited',
    date: 'September 28, 2025',
    description:
      'Certificate of Completion for the 2-hour Bootcamp on Leveraging Full Stack with AI, integrating artificial intelligence into full stack web development.',
    type: 'Completion',
    image: FullStackusingAI, 
  },
  {
    id: 3,
    title: 'UI/UX Course',
    organization: 'NoviTech R&D Private Limited',
    date: 'August 13 - September 16, 2025',
    description:
      'Successfully completed 30 days master class, an advanced UI/UX course covering user research, wireframing, prototyping, usability testing and interaction design best practices.',
    type: 'Completion',
    image: UIUXCourseCertificate, 
  },
  {
    id: 4,
    title: 'AI Powered Cyber Security Defense',
    organization: 'NoviTech R&D Private Limited',
    date: 'September 13, 2025',
    description:
      'Certificate of Completion for the 2-hour Bootcamp on AI Powered Cyber Security Defense, focusing on intelligent threat detection and prevention using AI systems.',
    type: 'Completion',
    image: AIPoweredCyberSecurityDefense, 
  },
  {
    id: 5,
    title: 'UX and UI – Designing with Color Theory',
    organization: 'Infosys Springboard',
    date: 'October 2024',
    description:
      'Certificate of Completion for mastering color theory in UX and UI design, focusing on color psychology, accessibility and visual harmony.',
    type: 'Completion',
    image: UXandUIDesigningwithColorTheory,
  },
  {
    id: 6,
    title: 'NPTEL - Cybersecurity and Privacy',
    organization: 'NPTEL (IIT)',
    date: 'July - October 2024',
    description:
      'Completed the NPTEL certified course on Cybersecurity and Privacy, focusing on cryptography, secure systems and privacy-preserving technologies.',
    type: 'Completion',
    image: NPTEL_Certificate, 
  },
  ];

  // Duplicate first and last for smooth wrap
  const extendedCertificates = [
    certificates[certificates.length - 1],
    ...certificates,
    certificates[0]
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('certificates');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleTransitionEnd = () => {
    setIsAnimating(false);
    if (currentIndex === certificates.length + 1) {
      setCurrentIndex(1); // Jump to first real slide
    } else if (currentIndex === 0) {
      setCurrentIndex(certificates.length); // Jump to last real slide
    }
  };

  const nextCertificate = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const prevCertificate = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextCertificate();
    } else if (distance < -minSwipeDistance) {
      prevCertificate();
    }
  };

  return (
    <section id="certificates" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Design & Certificates
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
            My featured design projects and professional certifications
          </p>

          <div className="max-w-4xl mx-auto relative overflow-hidden">
            {/* Carousel Container */}
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`
              }}
              onTransitionEnd={handleTransitionEnd}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {extendedCertificates.map((cert, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
                    {/* Image */}
                    <div className="mb-6">
                      <img
                        src={cert.image}
                        alt={`${cert.title}`}
                        className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                      />
                    </div>
                    {/* Icon + Info */}
                    <div className="flex items-center justify-center mb-6">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mr-4">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs uppercase tracking-wider text-primary-glow font-semibold">
                          {cert.type}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {cert.date}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                      {cert.title}
                    </h3>
                    <div className="text-lg text-primary-glow font-semibold mb-6">
                      {cert.organization}
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between absolute top-1/2 left-0 right-0 px-4 -translate-y-1/2">
              <Button variant="outline" size="sm" onClick={prevCertificate}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={nextCertificate}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Indicators */}
            <div className="text-center mt-6 flex justify-center space-x-2">
              {certificates.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index + 1 === currentIndex ? 'bg-primary' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;