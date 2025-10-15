import { useState, useEffect } from 'react';
import { GraduationCap, Calendar, MapPin, Star } from 'lucide-react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('about');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const education = [
    {
      degree: 'Bachelor of Engineering in Computer Science Engineering',
      institution: 'Nandha Engineering College',
      period: 'November 2022 - March 2026',
      cgpa: '8.7',
      status: 'Current'
    },
    {
      degree: 'Higher Secondary School',
      institution: 'Saraswathi Vidhyashram Higher Secondary School',
      period: 'June 2021 - March 2022',
      cgpa: '86%',
      status: 'Completed'
    },
    {
      degree: 'Secondary School',
      institution: 'Saraswathi Vidhyashram Higher Secondary School',
      period: 'June 2019 - March 2020',
      cgpa: '81%',
      status: 'Completed'
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about creating meaningful digital experiences through thoughtful design
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Personal Story */}
            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold text-gradient mb-6">My Journey</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a creative and detail-oriented UI/UX Designer with a strong foundation in user research, 
                  wireframing, prototyping and responsive design. My passion lies in creating intuitive 
                  user experiences that bridge the gap between user needs and business goals.
                </p>
                <p>
                  Skilled in tools like Figma, I have experience designing user flows and clean interfaces 
                  for both web and mobile platforms. I believe in combining empathy with technical skills 
                  to deeply understand user needs and translate them into practical, beautiful design solutions.
                </p>
                <p>
                  Known for strong collaboration, problem-solving and a user-centered mindset, I thrive 
                  in agile environments and enjoy working closely with development teams to bring designs to life.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-primary-glow">8.7</div>
                  <div className="text-sm text-muted-foreground">Current CGPA</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-secondary-glow">2026</div>
                  <div className="text-sm text-muted-foreground">Graduation Year</div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gradient mb-6">Education</h3>
              {education.map((edu, index) => (
                <div key={index} className="glass-card p-6 hover:scale-105 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 glass-card rounded-lg">
                      <GraduationCap className="w-6 h-6 text-primary-glow" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                        {edu.status === 'Current' && (
                          <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground font-medium mb-2">{edu.institution}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>{edu.cgpa}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Location */}
              <div className="glass-card p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-2 glass-card rounded-lg">
                    <MapPin className="w-6 h-6 text-secondary-glow" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">Erode, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;