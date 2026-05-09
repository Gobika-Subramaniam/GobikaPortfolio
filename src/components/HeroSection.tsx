import { useState, useEffect } from 'react';
import { Github, Linkedin, Phone, Mail, Download, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import myPhoto from '@/assets/images/my photo.png';
import resumeFile from '@/assets/resume/Resume_Gobika_S.pdf'; // ✅ Import resume file directly

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showResume, setShowResume] = useState(false);
  const typingString = 'Frontend Developer & UI/UX Designer';

  // Typing animation
  useEffect(() => {
  setIsVisible(true);

  let index = 0;
  let isDeleting = false;
  let timer: ReturnType<typeof setTimeout>;

  const type = () => {
    if (!isDeleting && index < typingString.length) {
      setTypedText(typingString.substring(0, index + 1));
      index++;
      timer = setTimeout(type, 100);
    } else if (isDeleting && index > 0) {
      setTypedText(typingString.substring(0, index - 1));
      index--;
      timer = setTimeout(type, 60);
    } else {
      if (!isDeleting && index === typingString.length) {
        setTimeout(() => {
          isDeleting = true;
          type();
        }, 1500);
      } else if (isDeleting && index === 0) {
        isDeleting = false;
        type();
      }
    }
  };

  timer = setTimeout(type, 500);

  return () => clearTimeout(timer);
  }, []);

  // ✅ Use imported file for viewing/downloading
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = resumeFile;
    link.download = 'Gobika_Resume.pdf';
    link.click();
  };

  const contactInfo = [
    {
      icon: Github,
      label: 'GitHub',
      value: 'Gobika-Subramaniam',
      href: 'https://github.com/Gobika-Subramaniam',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Gobika Subramaniam',
      href: 'https://www.linkedin.com/in/gobika-subramaniam-887996323/',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9345045689',
      href: 'tel:+919345045689',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'gobikasubramaniam2004@gmail.com',
      href: 'mailto:gobikasubramaniam2004@gmail.com',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 sm:px-8 md:px-16 relative"
    >
      <div className="max-w-6xl w-full">
        <div className="glass-hero text-center p-6 sm:p-12 rounded-xl shadow-lg">
          {/* Profile Image */}
          <div
            className={`mb-6 sm:mb-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="w-32 sm:w-40 h-32 sm:h-40 mx-auto rounded-full glass-card p-1 shadow-lg">
              <img
                src={myPhoto}
                alt="Gobika Subramaniam"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Name + Typing Text */}
          <div
            className={`mb-4 sm:mb-6 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">
              <span className="text-gradient">Gobika</span>{' '}
              <span className="text-foreground">Subramaniam</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-primary font-medium mb-6 min-h-[2rem]">
              {typedText}
            </p>
          </div>

          {/* Contact Info */}
          <div
            className={`mb-8 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="glass-card hover:glass-card-hover group transition-all duration-300 p-4 flex flex-col items-center text-center space-y-2 rounded-xl"
                  >
                    <Icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors duration-300" />
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {contact.label}
                    </span>
                    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-300 break-words max-w-[140px]">
                      {contact.value}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Buttons */}
          <div
            className={`flex flex-col sm:flex-row flex-wrap gap-4 justify-center transition-all duration-1000 delay-900 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Button
              variant="default"
              size="lg"
              className="bg-gradient-primary hover:bg-gradient-secondary text-white font-semibold px-8 py-3 rounded-full glow-primary"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View My Work
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-3 rounded-full"
              onClick={() =>
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Learn More
            </Button>

            {/* ✅ View Resume Inside Modal */}
            <Button
              variant="outline"
              size="lg"
              className="border-blue-400 text-blue-400 hover:bg-blue-500 hover:text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2"
              onClick={() => setShowResume(true)}
            >
              <FileText className="w-5 h-5" />
              View Resume
            </Button>

            {/* ✅ Download Resume */}
            <Button
              variant="default"
              size="lg"
              className="bg-secondary hover:bg-secondary/80 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2"
              onClick={downloadResume}
            >
              <Download className="w-5 h-5" /> Download Resume
            </Button>
          </div>
        </div>
      </div>

      {/* 🪟 Resume Modal */}
      {showResume && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fade-in-up">
          <div className="relative bg-zinc-900/90 rounded-2xl shadow-xl w-full max-w-4xl h-[80vh] border border-zinc-700 p-4 flex flex-col">
            {/* Close Button */}
            <button
              onClick={() => setShowResume(false)}
              className="absolute top-3 right-3 text-zinc-400 hover:text-white transition"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Resume Viewer */}
            <iframe
              src={resumeFile}
              className="w-full h-full rounded-lg border border-zinc-700"
              title="Gobika Resume"
            ></iframe>

            {/* Download inside modal */}
            <div className="mt-3 text-center">
              <Button
                variant="default"
                className="bg-gradient-primary hover:bg-gradient-secondary text-white font-semibold px-6 py-2 rounded-full flex items-center gap-2 mx-auto"
                onClick={downloadResume}
              >
                <Download className="w-4 h-4" /> Download Resume
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
