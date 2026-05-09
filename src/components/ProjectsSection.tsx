import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, RotateCw } from "lucide-react";

import PomegranateFruitDiseaseDetection from "@/assets/images/PomegranateFruitDiseaseDetection.png";
import EventTechFinder from "@/assets/images/EventTechFinder.png";
import b1 from "@/assets/images/b1.png";
import objectDetection from "@/assets/images/objectDetection.jpg";     
import sentimentAnalysis from "@/assets/images/sentimentAnalysis.webp";     

const Projects = () => {
  const projects = [
     {
      title: "Pomegranate Fruit Disease Detection",
      description:
        "AI-powered system to detect diseases in pomegranate fruits using machine learning and image processing.",
      detailedDescription:
        "This project is a Final Year AI/ML application that uses image classification techniques to detect diseases in pomegranate fruits. It is built using machine learning models integrated with a React frontend for user interaction. The system helps farmers and agricultural users identify fruit diseases early and improve crop health through accurate predictions.",
      image: PomegranateFruitDiseaseDetection,
      technologies: ["AI/ML", "React JS"],
      githubUrl: "https://github.com/Gobika-Subramaniam/Final-year-project_CMAF",
    },
    {
    title: "Event Tech Finder",
    description:
      "A web platform that helps students discover and register for upcoming events conducted across different colleges.",
    detailedDescription:
      "Event Tech Finder is a student-focused event discovery system built using React and SQL. It allows colleges to publish events and students to explore, register and stay updated with inter-college opportunities. The system improves event accessibility and simplifies registration workflow.",
    image: EventTechFinder, 
    technologies: ["React", "SQL"],
    githubUrl: "https://github.com/Gobika-Subramaniam/Event-Tech-Finder",
    },
    {
      title: "Bakery Web Page",
      description:
        "A responsive and visually appealing bakery website showcasing products and services.",
      detailedDescription:
        "This Bakery Web Page project highlights a modern, user-friendly design with React and Tailwind CSS. Features include a product gallery, contact form, smooth animations and responsive layout ensuring optimal experience across all devices.",
      image: b1,
      technologies: ["HTML", "CSS", "UI/UX Design"],
      githubUrl: "https://github.com/Gobika-Subramaniam/bakeryWeb-page",
    },
    {
      title: "Object Detection with YOLO",
      description:
        "Real-time object detection system with text functionality using YOLO framework.",
      detailedDescription:
        "This project integrates YOLO object detection with real-time speech output. Built with Python, OpenCV and YOLO, it detects objects from live camera feed and announces the detected objects, enhancing accessibility and interactive applications.",
      image: objectDetection,
      technologies: ["Python", "YOLO", "OpenCV"],
      githubUrl:
        "https://github.com/Gobika-Subramaniam/Object-Detection-Using-Yolo-with-Speech-Functionality-",
    },
    {
      title: "Sentiment Analysis",
      description:
        "Analyze user text to determine positive, negative or neutral sentiment.",
      detailedDescription:
        "Developed a Deep Learning-based Sentiment Analysis model using TensorFlow and Keras. Implemented LSTM architecture to classify text sentiment as positive, negative or neutral with high accuracy.",
      image: sentimentAnalysis,
      technologies: ["Python", "LSTM", "TensorFlow", "Keras", "Deep Learning"],
      githubUrl: "https://github.com/Gobika-Subramaniam/Sentiment-Analysis",
    },
  ];

  const [flippedCards, setFlippedCards] = useState(new Set());

  const toggleFlip = (index: number) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <section id="projects" className="py-20 relative">
      {/* Flip and Glow animation CSS */}
      <style>{`
        @keyframes glow {
          0%, 100% {
            filter: drop-shadow(0 0 2px #00ffea) drop-shadow(0 0 6px #00ffea);
          }
          50% {
            filter: drop-shadow(0 0 5px #00ffea) drop-shadow(0 0 15px #00ffea);
          }
        }
        .animate-glow {
          animation: glow 1.5s infinite alternate;
        }
        .flip-card {
          perspective: 1000px;
          height: 420px;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        .flip-card.flipped .flip-card-inner {
          transform: rotateY(180deg);
        }
        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          border-radius: 8px;
        }
        .flip-card-back {
          transform: rotateY(180deg);
        }
      `}</style>

      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-primary">Projects</span>
          </h2>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`flip-card ${
                  flippedCards.has(index) ? "flipped" : ""
                }`}
              >
                <div className="flip-card-inner">
                  {/* Front Side */}
                  <Card className="flip-card-front group bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card-hover transition-all duration-500 hover:shadow-glow hover:-translate-y-2">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6 justify-center">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Flip to Back Button - Violet Prototype Button */}
                      <Button
                        size="sm"
                        className="w-full bg-violet-600 text-white hover:bg-violet-700"
                        onClick={() => toggleFlip(index)}
                      >
                        <RotateCw className="w-4 h-4 mr-2" />
                        Flip
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Back Side */}
                  <Card className="flip-card-back bg-card/50 backdrop-blur-sm border-border/50">
                    <CardContent className="p-6 h-full flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-semibold mb-4 text-primary">
                          {project.title}
                        </h3>
                        <h4 className="text-lg font-medium mb-3">
                          Detailed Description
                        </h4>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {project.detailedDescription}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-auto">
                        {/* GitHub Link */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border hover:bg-secondary transition-colors hover:shadow-glow"
                          asChild
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                          >
                            <Github className="w-4 h-4 text-white animate-glow" />
                            GitHub
                          </a>
                        </Button>

                        {/* Flip Back Button */}
                        <Button
                          size="sm"
                          className="bg-violet-600 text-white hover:bg-violet-700"
                          onClick={() => toggleFlip(index)}
                        >
                          <RotateCw className="w-4 h-4 mr-2" />
                          Flip Back
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;