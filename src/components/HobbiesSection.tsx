import { useState, useEffect } from 'react';

const HobbiesSection = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  const hobbies = [
    {
      id: 1,
      icon: '🎨',
      title: 'Digital Art',
      description: 'Creating digital illustrations and exploring new art techniques',
    },
    {
      id: 2,
      icon: '🎮',
      title: 'Gaming',
      description: 'Exploring game design and user experience in interactive media',
    },
    {
      id: 3,
      icon: '📷',
      title: 'Photography',
      description: 'Capturing moments and understanding visual composition',
    },
    {
      id: 4,
      icon: '🌱',
      title: 'Learning',
      description: 'Continuously exploring new technologies and design trends',
    },
    {
      id: 5,
      icon: '🎵',
      title: 'Music',
      description: 'Listening to music and discovering inspiration for creative work',
    },
    {
      id: 6,
      icon: '📚',
      title: 'Reading',
      description: 'Reading design books and staying updated with industry trends',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setTimeout(() => {
              setVisibleItems(prev => [...prev, index]);
            }, index * 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = document.querySelectorAll('.hobby-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="hobbies" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Hobbies & Interests
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beyond design and development, here's what keeps me inspired and creative
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hobbies.map((hobby, index) => (
            <div
              key={hobby.id}
              data-index={index}
              className={`hobby-item transition-all duration-700 ${
                visibleItems.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="glass-card p-6 text-center group hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="text-4xl mb-4 group-hover:animate-bounce transition-all duration-300">
                  {hobby.icon}
                </div>
                <h3 className="text-xl font-semibold text-gradient mb-3 group-hover:text-primary-glow transition-colors duration-300">
                  {hobby.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {hobby.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Fun Section */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-gradient mb-4">
              Fun Fact
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I believe that creativity comes from diverse experiences. Whether I'm sketching, 
              gaming, or listening to music, each hobby contributes to my design perspective 
              and helps me think outside the box when solving user experience challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HobbiesSection;