import { useState, useEffect } from 'react';
import { Play, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoginPage from "@/assets/images/LoginPage.png";
import FoodApp from "@/assets/images/FoodApp.png";
import Task3 from "@/assets/images/Task 3.jpg";
import Task4 from "@/assets/images/Task 4.png";
import FoodOrderApp from "@/assets/videos/FoodOrderApp.mp4";
import LoginPageV from "@/assets/videos/LoginPageV.mp4";

const designs = [
  {
    id: 1,
    title: 'Mobile App Login/Signup Flow',
    category: 'Mobile App UI/UX Design',
    description:
      'A comprehensive mobile application authentication flow featuring modern UI principles, user-friendly design approach and seamless user experience across welcome, signup and login screens.',
    tools: ['Figma'],
    image: LoginPage,
    videoUrl: LoginPageV,
  },
  {
    id: 2,
    title: 'Food App Dashboard',
    category: 'Web App UI/UX Design',
    description:
      'A clean and modern dashboard interface for a food order application with data visualization, user management and responsive design.',
    tools: ['Figma'],
    image: FoodApp,
    videoUrl: FoodOrderApp,
  },
  {
    id: 3,
    title: 'The Wild Robot – Homepage Design',
    category: 'Website UI Design',
    description:
      'A visually engaging homepage concept inspired by “The Wild Robot,” featuring organic color palettes, nature-inspired elements and storytelling-focused layout.',
    tools: ['Figma'],
    image: Task3,
  },
  {
    id: 4,
    title: 'Weather App Homepage',
    category: 'Mobile App UI Design',
    description:
      'A minimalist weather app interface showcasing real-time weather data with smooth gradient transitions, intuitive icons and clear typography for quick updates.',
    tools: ['Figma'],
    image: Task4,
  },
];

const DesignSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [visible, setVisible] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null); // 👈 Added for fullscreen

  const itemsPerPage = 3;

  const nextSlide = () => {
    setDirection('next');
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerPage >= designs.length ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setDirection('prev');
    setCurrentIndex((prevIndex) =>
      prevIndex - 1 < 0 ? designs.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const section = document.getElementById('design');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.1 }
    );
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const visibleDesigns = visible ? designs.slice(currentIndex, currentIndex + itemsPerPage) : [];

  return (
    <section
      id="design"
      className="relative py-20 px-4 bg-transparent overflow-hidden transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-4">
          Designs
        </h2>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-16">
          Creative designs and prototypes showcasing UI/UX expertise
        </p>

        {/* Animated Container */}
        <div className="relative w-full overflow-hidden">
          <div
            className={`flex transition-transform duration-700 ease-in-out ${
              direction === 'next' ? '-translate-x-full' : 'translate-x-full'
            }`}
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
            }}
          >
            {designs.map((design) => (
              <div
                key={design.id}
                className="min-w-[calc(100%/3)] p-4 flex justify-center"
              >
                <div className="glass-card group p-6 rounded-2xl border border-zinc-200/10 bg-white/5 dark:bg-zinc-900/40 hover:bg-white/10 dark:hover:bg-zinc-800/60 backdrop-blur-md transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between max-w-sm">
                  {/* Image (click to fullscreen) */}
                  <div
                    className="relative overflow-hidden rounded-xl mb-4 cursor-pointer"
                    onClick={() => setFullscreenImage(design.image)} // 👈 Open fullscreen on click
                  >
                    <img
                      src={design.image}
                      alt={design.title}
                      className="w-full h-60 object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {design.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-zinc-400 mb-4">{design.description}</p>

                  {/* Tools */}
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {design.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm border border-purple-500/20"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* View Prototype Button */}
                  {design.videoUrl && (
                    <Button
                      asChild
                      className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-blue-600 hover:to-purple-500 text-white w-full flex items-center justify-center gap-2 transition-transform duration-300 group-hover:scale-105"
                    >
                      <a
                        href={design.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Play className="w-5 h-5" /> View Prototype
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-8 mt-10">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-white transition backdrop-blur-md"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-white transition backdrop-blur-md"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              className="absolute top-4 right-4 text-white hover:text-red-500 transition"
              onClick={() => setFullscreenImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={fullscreenImage}
              alt="Full view"
              className="w-full h-auto max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default DesignSection;