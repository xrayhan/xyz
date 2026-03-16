/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lightbulb, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  User,
  Briefcase,
  Terminal,
  Facebook,
  Camera,
  Link as LinkIcon,
  Database,
  Layers,
  Zap,
  Activity,
  Server,
  X
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  image: string;
  type: 'Frontend' | 'Backend' | 'Fullstack';
}

// --- Components ---

const MouseFollower = ({ isLit }: { isLit: boolean }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      animate={{ opacity: isLit ? 1 : 0 }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: `radial-gradient(800px at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.15), transparent 80%)`
      }}
    />
  );
};

const ProjectCard = ({ project, onSelect }: { project: Project, onSelect: (id: number) => void }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => onSelect(project.id)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60" />
        <img 
          src={project.image} 
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 z-20 rounded-lg bg-blue-500/20 p-2 text-blue-400 backdrop-blur-md border border-blue-500/20">
          {project.type === 'Backend' ? <Terminal size={20} /> : project.type === 'Frontend' ? <Globe size={20} /> : <Cpu size={20} />}
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-white/40 transition-colors hover:text-white"
          >
            <ExternalLink size={18} />
          </a>
        </div>
        <p className="mb-4 text-sm text-white/60 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-[10px] text-white/40 border border-white/5">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isLit, setIsLit] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [loadingProject, setLoadingProject] = useState(false);

  const fetchProjectDetails = async (id: number) => {
    setLoadingProject(true);
    try {
      const res = await fetch(`/api/projects/${id}`);
      const data = await res.json();
      setSelectedProject(data);
    } catch (err) {
      console.error("Failed to fetch project details", err);
    } finally {
      setLoadingProject(false);
    }
  };

  const projects: Project[] = [
    {
      id: 1,
      title: "Smart E-Commerce API",
      description: "A robust backend system with JWT auth, payment integration, and inventory management.",
      tech: ["Node.js", "Express", "MongoDB", "Stripe"],
      link: "#",
      image: "https://picsum.photos/seed/ecommerce/800/600",
      type: "Backend"
    },
    {
      id: 2,
      title: "AI Chat Interface",
      description: "Real-time chat application powered by Gemini AI with streaming responses.",
      tech: ["React", "Tailwind", "Gemini API", "WebSockets"],
      link: "#",
      image: "https://picsum.photos/seed/aichat/800/600",
      type: "Fullstack"
    },
    {
      id: 3,
      title: "Portfolio Engine",
      description: "Dynamic portfolio generator with custom themes and interactive components.",
      tech: ["TypeScript", "Framer Motion", "Vite"],
      link: "#",
      image: "https://picsum.photos/seed/portfolio/800/600",
      type: "Frontend"
    },
    {
      id: 4,
      title: "Cloud Task Manager",
      description: "A collaborative task management tool with real-time updates and team workspace.",
      tech: ["Next.js", "Firebase", "Tailwind", "Zustand"],
      link: "#",
      image: "https://picsum.photos/seed/tasks/800/600",
      type: "Fullstack"
    },
    {
      id: 5,
      title: "Secure Auth System",
      description: "A standalone authentication service supporting OAuth, 2FA, and session management.",
      tech: ["Go", "Redis", "PostgreSQL", "Docker"],
      link: "#",
      image: "https://picsum.photos/seed/auth/800/600",
      type: "Backend"
    }
  ];

  const handlePull = () => {
    setIsLit(!isLit);
  };

  return (
    <div className={`min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30 transition-colors duration-700 ${isLit ? 'bg-[#020617]' : ''}`}>
      <MouseFollower isLit={isLit} />
      
      <AnimatePresence mode="wait">
        {!isLit ? (
          <motion.div 
            key="initial-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a]"
          >
            <div className="relative flex flex-col items-center">
              {/* Glowing Aura behind bulb */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-blue-500/5 blur-[80px]" />
              
              <motion.div
                onClick={handlePull}
                animate={{ 
                  scale: [1, 1.05, 1],
                  filter: ["brightness(0.6)", "brightness(0.9)", "brightness(0.6)"],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 rounded-full p-8 bg-white/5 text-white/30 cursor-pointer hover:bg-white/10 transition-colors border border-white/5"
              >
                <Lightbulb size={100} strokeWidth={1} />
              </motion.div>

              <motion.div 
                className="relative z-10 group cursor-pointer flex flex-col items-center"
                onClick={handlePull}
                whileHover={{ y: 5 }}
                whileTap={{ y: 20 }}
              >
                <div className="h-40 w-1 bg-gradient-to-b from-white/20 to-transparent group-hover:from-blue-500 transition-colors" />
                <div className="h-8 w-8 rounded-full border-4 border-white/10 bg-[#0a0a0a] group-hover:border-blue-500 transition-colors shadow-2xl flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-white/20 group-hover:bg-blue-500" />
                </div>
                <motion.span 
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mt-6 text-[10px] uppercase tracking-[0.4em] text-white/40 group-hover:text-blue-500 transition-colors font-black"
                >
                  Pull to Enter
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Corner Light Switch */}
            <div className="fixed top-8 right-8 z-[60]">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePull}
                className="group relative flex flex-col items-center cursor-pointer"
              >
                <div className="rounded-full bg-blue-600 p-3 text-white shadow-[0_0_30px_rgba(37,99,235,0.6)] border border-white/20">
                  <Lightbulb size={24} />
                </div>
                <div className="h-10 w-0.5 bg-gradient-to-b from-blue-600 to-transparent" />
                <div className="h-2 w-2 rounded-full bg-blue-600" />
                <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] uppercase tracking-widest text-blue-400 font-bold whitespace-nowrap">
                  Turn Off
                </span>
              </motion.div>
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 z-40 w-full border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <span className="text-xl font-bold tracking-tighter">RH.</span>
                <div className="flex gap-8 text-sm font-medium text-white/60">
                  <a href="#about" className="hover:text-white transition-colors">About</a>
                  <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                  <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>
              </div>
            </nav>

            <main className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20">
              {/* Hero Section */}
              <section id="about" className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
                    </span>
                    Available for new projects
                  </div>
                  <h2 className="mb-6 text-5xl font-black tracking-tight sm:text-7xl">
                    Building digital <br />
                    <span className="text-blue-500">experiences.</span>
                  </h2>
                  <p className="mb-8 max-w-lg text-lg leading-relaxed text-white/60">
                    <span className="font-bold text-white">I'm </span>
                    <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Rayhan Hossain</span>
                    , a full-stack developer passionate about creating 
                    smart, efficient, and beautiful applications. I specialize in 
                    modern web technologies and backend architecture.
                  </p>
                  <div className="flex gap-4">
                    <a 
                      href="mailto:patwaryrayhan767@gmail.com"
                      className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    >
                      Get in touch
                    </a>
                    <div className="flex items-center gap-2">
                      <a 
                        href="https://www.facebook.com/rayhan.patwary.69/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-all text-white/60 hover:text-white"
                        title="Facebook"
                      >
                        <Facebook size={20} />
                      </a>
                      <a 
                        href="https://filmfreeway.com/RayhanHossain994/photos" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-all text-white/60 hover:text-white"
                        title="FilmFreeway"
                      >
                        <Camera size={20} />
                      </a>
                      <a 
                        href="https://hossainrayhan69.bio.link" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-all text-white/60 hover:text-white"
                        title="Bio Link"
                      >
                        <LinkIcon size={20} />
                      </a>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent" />
                  <img 
                    src="/img_rayhan.png" 
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('picsum')) {
                        target.src = "https://picsum.photos/seed/rayhan-hossain-profile/800/800";
                      }
                    }}
                    alt="Rayhan Hossain" 
                    className="h-full w-full rounded-[1.5rem] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </section>

              {/* Stats Section */}
              <section className="mt-32 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Years Experience", value: "3+" },
                  { label: "Projects Completed", value: "20+" },
                  { label: "Happy Clients", value: "15+" },
                  { label: "Coffee Consumed", value: "∞" }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-white/5 bg-white/5 p-6 text-center"
                  >
                    <div className="text-3xl font-black text-blue-500">{stat.value}</div>
                    <div className="text-xs uppercase tracking-widest text-white/40">{stat.label}</div>
                  </motion.div>
                ))}
              </section>

              {/* Skills Section */}
              <section className="mt-40">
                <div className="mb-12 text-center">
                  <h2 className="text-4xl font-black tracking-tight">Technical <span className="text-blue-500">Expertise</span></h2>
                  <p className="text-white/40">The languages and tools I use to bring ideas to life.</p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  {/* Frontend Skills */}
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm"
                  >
                    <div className="mb-6 flex items-center gap-4">
                      <div className="rounded-2xl bg-blue-500/20 p-3 text-blue-400">
                        <Layers size={28} />
                      </div>
                      <h3 className="text-2xl font-bold">Frontend Development</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "React", level: "95%" },
                        { name: "TypeScript", level: "90%" },
                        { name: "Tailwind CSS", level: "98%" },
                        { name: "Next.js", level: "85%" },
                        { name: "HTML5/CSS3", level: "100%" },
                        { name: "Framer Motion", level: "90%" }
                      ].map((skill) => (
                        <div key={skill.name} className="group">
                          <div className="mb-2 flex justify-between text-sm">
                            <span className="text-white/60 group-hover:text-white transition-colors">{skill.name}</span>
                            <span className="text-blue-500">{skill.level}</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: skill.level }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                              className="h-full bg-blue-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Backend Skills */}
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm"
                  >
                    <div className="mb-6 flex items-center gap-4">
                      <div className="rounded-2xl bg-emerald-500/20 p-3 text-emerald-400">
                        <Database size={28} />
                      </div>
                      <h3 className="text-2xl font-bold">Backend Development</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "Node.js", level: "92%" },
                        { name: "Express", level: "95%" },
                        { name: "MongoDB", level: "88%" },
                        { name: "PostgreSQL", level: "80%" },
                        { name: "Python", level: "75%" },
                        { name: "REST APIs", level: "98%" }
                      ].map((skill) => (
                        <div key={skill.name} className="group">
                          <div className="mb-2 flex justify-between text-sm">
                            <span className="text-white/60 group-hover:text-white transition-colors">{skill.name}</span>
                            <span className="text-emerald-500">{skill.level}</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: skill.level }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.2 }}
                              className="h-full bg-emerald-500"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* Projects Section */}
              <section id="projects" className="mt-40">
                <div className="mb-12 flex items-end justify-between">
                  <div>
                    <h2 className="text-4xl font-black tracking-tight">Featured Work</h2>
                    <p className="text-white/40">A selection of my recent technical projects.</p>
                  </div>
                  <div className="hidden h-px flex-1 bg-white/5 mx-8 sm:block" />
                  <button className="text-sm font-bold text-blue-500 hover:underline">View all</button>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <div key={project.id}>
                      <ProjectCard project={project} onSelect={fetchProjectDetails} />
                    </div>
                  ))}
                </div>
              </section>

              {/* Contact Section */}
              <section id="contact" className="mt-40 rounded-[2.5rem] bg-blue-600 p-12 text-center sm:p-20">
                <h2 className="mb-6 text-4xl font-black tracking-tight sm:text-6xl">
                  Let's work together.
                </h2>
                <p className="mx-auto mb-10 max-w-xl text-lg text-white/80">
                  Have a project in mind or just want to say hi? My inbox is always open.
                </p>
                <a 
                  href="mailto:patwaryrayhan767@gmail.com"
                  className="inline-flex items-center gap-3 rounded-2xl bg-white px-10 py-5 text-lg font-bold text-blue-600 transition-transform hover:scale-105 active:scale-95"
                >
                  <Mail size={24} />
                  Send a Message
                </a>
              </section>
            </main>

            <footer className="border-t border-white/5 py-12 text-center text-sm text-white/20">
              <p>© 2026 Rayhan Hossain. Built with passion.</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-8 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 text-white/40 hover:text-white"
              >
                <X size={24} />
              </button>

              <div className="mb-8 flex items-center gap-4">
                <div className="rounded-2xl bg-blue-500/20 p-3 text-blue-400">
                  <Activity size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Backend Status</h3>
                  <p className="text-sm text-white/40">Real-time server diagnostics</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/40">Status</div>
                  <div className="flex items-center gap-2 text-lg font-bold text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    {selectedProject.status}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-white/40">Server Load</div>
                  <div className="text-lg font-bold">{selectedProject.serverLoad}</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/5 p-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white/60">
                  <Server size={16} />
                  Active Endpoints
                </div>
                <div className="space-y-2">
                  {selectedProject.endpoints.map((ep: string) => (
                    <div key={ep} className="font-mono text-xs text-blue-400 bg-blue-500/5 p-2 rounded-lg border border-blue-500/10">
                      {ep}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-black/40 p-6">
                <div className="mb-4 text-sm font-bold text-white/60">Recent Logs</div>
                <div className="space-y-1 font-mono text-[10px] text-white/40">
                  {selectedProject.logs.map((log: string, i: number) => (
                    <div key={i} className="flex gap-4">
                      <span className="text-blue-500/40">[{new Date().toLocaleTimeString()}]</span>
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loadingProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
          >
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
