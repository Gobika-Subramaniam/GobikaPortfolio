import { useState, useEffect } from 'react';
import { Github, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
    {
      icon: MapPin,
      label: 'Location',
      value: 'Erode, Tamil Nadu',
      href: '#',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="glass-hero text-center">
          {/* Profile Image */}
          <div
            className={`mb-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="w-40 h-40 mx-auto rounded-full glass-card p-1 float shadow-lg">
              <img
                src="/images/my photo.png"
                alt="Gobika Subramaniam"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Name and Title */}
          <div
            className={`mb-8 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="text-gradient">Gobika</span>{' '}
              <span className="text-foreground">Subramaniam</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6">
              Creative UI/UX Designer & Frontend Developer
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate and detail-oriented UI/UX Designer with a strong foundation in
              user research, wireframing, prototyping and responsive design. Skilled in
              tools like Figma with experience designing intuitive user flows and clean
              interfaces for web and mobile platforms. I combine empathy and communication
              skills to deeply understand user needs and translate them into practical
              design solutions.
            </p>
          </div>

          {/* Contact Information */}
          <div
            className={`mb-8 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      contact.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="glass-card hover:glass-card-hover group transition-all duration-300 p-4 flex flex-col items-center space-y-2"
                  >
                    <Icon className="w-6 h-6 text-primary-glow group-hover:text-secondary-glow transition-colors duration-300" />
                    <span className="text-sm font-medium text-foreground group-hover:text-primary-glow transition-colors duration-300">
                      {contact.label}
                    </span>
                    <span className="text-xs text-muted-foreground text-center group-hover:text-foreground transition-colors duration-300 break-words max-w-full overflow-hidden">
                      {contact.value}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-900 ${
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;