import { useState, useRef } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import DesignSection from "@/components/DesignSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificatesSection from "@/components/CertificatesSection";
import HobbiesSection from "@/components/HobbiesSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react"; // ✅ Removed Twitter

const Index = () => {
  const [showContact, setShowContact] = useState(false);
  const contactRef = useRef<HTMLDivElement | null>(null);

  const handleGetInTouch = () => {
    setShowContact(true);
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <DesignSection />
        <ProjectsSection />
        <CertificatesSection />
        <HobbiesSection />

        {/* Hidden Contact Section */}
        {showContact && (
          <section
            ref={contactRef}
            id="contact"
            className="py-20 bg-section-gradient transition-all duration-700"
          >
            <div className="container mx-auto px-6">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                  Let's <span className="text-primary">Connect</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                  {/* Contact Info */}
                  <div>
                    <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      I'm always interested in new opportunities and exciting
                      projects. Whether you have a project in mind or just want
                      to chat about design and development, feel free to reach
                      out!
                    </p>

                    {/* Contact Details */}
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-muted-foreground">
                            gobikasubramaniam2004@example.com
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Phone</p>
                          <p className="text-muted-foreground">
                            +91 93450 45689
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Location</p>
                          <p className="text-muted-foreground">
                            Erode, Tamil Nadu, India
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Social Buttons (LinkedIn + GitHub Only) */}
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border hover:bg-secondary transition-colors"
                        asChild
                      >
                        <a
                          href="https://www.linkedin.com/in/gobika-subramaniam-887996323/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border hover:bg-secondary transition-colors"
                        asChild
                      >
                        <a
                          href="https://github.com/Gobika-Subramaniam"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                    <CardContent className="p-8">
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">
                              First Name
                            </label>
                            <Input
                              placeholder="Full name"
                              className="bg-background/50 border-border focus:border-primary transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-2 block">
                              Last Name
                            </label>
                            <Input
                              placeholder="Initial"
                              className="bg-background/50 border-border focus:border-primary transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Email
                          </label>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            className="bg-background/50 border-border focus:border-primary transition-colors"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Message
                          </label>
                          <Textarea
                            placeholder="Type your message..."
                            rows={4}
                            className="bg-background/50 border-border focus:border-primary transition-colors resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90 transition-all duration-300 hover:shadow-glow"
                        >
                          Send Message
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="glass-card p-8">
            <h3 className="text-2xl font-semibold text-gradient mb-4">
              Let's Create Something Amazing Together
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always open to discussing new opportunities and creative
              projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleGetInTouch}
                className="px-6 py-3 bg-gradient-primary text-white rounded-full font-semibold hover:bg-gradient-secondary transition-all duration-300 glow-primary"
              >
                Get In Touch
              </button>
              <a
                href="https://www.linkedin.com/in/gobika-subramaniam-887996323/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-full font-semibold transition-all duration-300"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
          <div className="mt-8 text-sm text-muted-foreground">
            <p>
              &copy; 2024 Gobika Subramaniam. Made with ❤️ using React &
              TypeScript
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;