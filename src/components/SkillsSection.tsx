import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2, Database, Monitor, GitBranch, PenTool, Layers, Users
} from "lucide-react";

const SkillsSection = () => {
  const [active, setActive] = useState("All");

  const categories = [
    {
      title: "Languages",
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      skills: [{ name: "Java ☕", level: 80}]
    },
    {
      title: "Databases",
      icon: <Database className="w-6 h-6 text-blue-500" />,
      skills: [
        { name: "MySQL 🗄️", level: 80}
      ]
    },
    {
      title: "Web Development",
      icon: <Monitor className="w-6 h-6 text-blue-600" />,
      skills: [
        { name: "HTML 🌐", level: 50},
        { name: "CSS 🎨", level: 50},
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <GitBranch className="w-6 h-6 text-green-400" />,
      skills: [
        { name: "Git", level: 80 },
        { name: "GitHub", level: 85 },
        { name: "VS Code", level: 90 }
      ]
    },
    {
      title: "UI/UX Design",
      icon: <PenTool className="w-6 h-6 text-indigo-500" />,
      skills: [
        { name: "Wireframing 📐", level: 80 },
        { name: "Prototyping 🎯", level: 90 },
        { name: "User Research 🔍", level: 90 }
      ]
    },
    {
      title: "Design Tools",
      icon: <Layers className="w-6 h-6 text-indigo-600" />,
      skills: [
        { name: "Figma 🎨", level: 60 },
        { name: "Canva 🎯", level: 50},
        { name: "PowerPoint 📊", level: 50}
      ]
    },
    {
      title: "Soft Skills",
      icon: <Users className="w-6 h-6 text-blue-300" />,
      skills: [
        { name: "Teamwork 🤝", level: 100, exp: "Always " },
        { name: "Adaptability 🔄", level: 100, exp: "High" },
        { name: "Problem Solving 🧩", level: 50}
      ]
    }
  ];

  const filtered =
    active === "All" ? categories : categories.filter((c) => c.title === active);

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-indigo-700 text-transparent bg-clip-text">
            Skills & Knowledge
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-2">
            A next-level showcase of technical expertise and creativity ✨
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 flex-wrap mb-10">
          {["All", ...categories.map((c) => c.title)].map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                active === tab
                  ? "bg-gradient-to-r from-blue-500 to-indigo-700 text-white shadow-lg scale-105"
                  : "bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filtered.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ rotateX: 5, rotateY: -5, scale: 1.03 }}
                className="glass-card p-6 rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  {category.icon}
                  <h3 className="text-lg font-semibold text-primary">{category.title}</h3>
                </div>

                {/* Skills with radial bars */}
                <ul className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.2 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4"
                    >
                      <div className="relative w-14 h-14">
                        <svg className="absolute inset-0" viewBox="0 0 36 36">
                          <path
                            className="text-gray-200"
                            strokeWidth="3"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
                          />
                          <motion.path
                            strokeWidth="3"
                            stroke="url(#gradBlue)"
                            fill="none"
                            strokeLinecap="round"
                            d="M18 2a16 16 0 1 1 0 32 16 16 0 1 1 0-32"
                            strokeDasharray="100, 100"
                            strokeDashoffset="100"
                            initial={{ strokeDashoffset: 100 }}
                            whileInView={{ strokeDashoffset: 100 - skill.level }}
                            transition={{ duration: 1.2, delay: i * 0.3 }}
                          />
                          <defs>
                            <linearGradient id="gradBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
                              <stop offset="100%" stopColor="#1e40af" /> {/* blue-900 / indigo */}
                            </linearGradient>
                          </defs>
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{skill.name}</p>
                        <p className="text-xs text-muted-foreground">{skill.exp}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground italic">
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;