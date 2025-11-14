'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Mail, Calendar, ExternalLink } from 'lucide-react';

interface Portfolio {
  name: string;
  title?: string;
  contact_email?: string;
  summary?: string;
  skills?: string[];
  experience?: any[];
  education?: any[];
  projects?: any[];
  theme?: string;
}

interface Props {
  portfolio: Portfolio;
  preview?: boolean;
}

export default function EnhancedPortfolio({ portfolio, preview = false }: Props) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <FloatingBlobs />
      <ParticleCanvas />

      {/* Fixed Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
              A
            </div>
            <span className="font-medium">Powered by Autofolio</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark((s) => !s)}
              className="px-4 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition text-sm font-medium"
            >
              {dark ? '☀️ Light' : '🌙 Dark'}
            </button>
            <a
              href={`mailto:${portfolio.contact_email ?? ''}`}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white border border-blue-700 transition text-sm font-medium"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 pt-20">
        {/* Header Section */}
        <header className="max-w-6xl mx-auto px-6 pt-8 pb-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              {portfolio.name}
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium">{portfolio.title}</p>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 space-y-8">
            <Hero portfolio={portfolio} />

            <Separator className="bg-slate-200 dark:bg-slate-800" />

            {portfolio.summary && (
              <section className="space-y-4">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">About</h2>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 bg-white/90 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-sm">
                  {portfolio.summary}
                </p>
              </section>
            )}

            <Separator className="bg-slate-200 dark:bg-slate-800" />

            <Projects projects={portfolio.projects || []} />

            <Separator className="bg-slate-200 dark:bg-slate-800" />

            <Experience experience={portfolio.experience || []} />
          </section>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">


              <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Key Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {portfolio.skills?.slice(0, 12).map((s, i) => (
                    <Badge
                      key={i}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition"
                    >
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Education</h3>
                <div className="space-y-4">
                  {portfolio.education?.map((edu: any, idx: number) => (
                    <div key={idx} className="text-sm">
                      <div className="flex justify-between items-start gap-2">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">{edu.degree}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-500 whitespace-nowrap">{edu.duration}</div>
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-xs mt-1">{edu.institution}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Contact</h3>
                <div className="text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{portfolio.contact_email}</span>
                  </div>
                </div>
              </div>

              <DraggableGallery projects={portfolio.projects || []} />

              <div className="text-xs text-slate-500 dark:text-slate-500 text-center italic bg-slate-100/50 dark:bg-slate-800/30 p-3 rounded-lg">
                💡 Tip: Drag the project cards in the gallery!
              </div>
            </div>
          </aside>
        </main>

        <footer className="max-w-6xl mx-auto px-6 py-8 text-center border-t border-slate-200 dark:border-slate-800 mt-12">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} {portfolio.name} — Built with ❤️ and Autofolio
          </p>
        </footer>
      </div>
    </div>
  );
}

function Hero({ portfolio }: { portfolio: Portfolio }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative bg-gradient-to-br from-white to-blue-50 dark:from-slate-900 dark:to-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur"
    >
      <div className="flex flex-col md:flex-row md:items-center md:gap-8">
        <div className="flex-shrink-0">
          <ProfileAvatar name={portfolio.name} />
        </div>

        <div className="mt-6 md:mt-0 flex-1">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
            {portfolio.name}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mt-2 font-medium">
            {portfolio.title}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${portfolio.contact_email ?? ''}`}
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
            >
              Get in touch
            </a>

            <a
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition"
              href="#projects"
            >
              View projects
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProfileAvatar({ name }: { name: string }) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  return (
    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-400 flex items-center justify-center text-white text-3xl font-bold shadow-2xl ring-4 ring-white dark:ring-slate-800">
      {initials}
    </div>
  );
}

function Projects({ projects }: { projects: any[] }) {
  return (
    <section id="projects" className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Selected Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={i}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-white/90 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition"
          >
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{p.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{p.description}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.technologies?.map((t: string, idx: number) => (
                <Badge
                  key={idx}
                  className="text-xs px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg font-medium"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience({ experience }: { experience: any[] }) {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Experience</h2>
      <div className="space-y-4">
        {experience.map((e, i) => (
          <div
            key={i}
            className="bg-white/90 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="font-bold text-lg text-slate-900 dark:text-slate-100">{e.position}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">{e.company}</div>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-500 flex items-center gap-2 whitespace-nowrap">
                <Calendar className="w-4 h-4" /> {e.duration}
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{e.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function DraggableGallery({ projects }: { projects: any[] }) {
  if (!projects.length) return null;
  return (
    <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur">
      <h4 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-4">Project Gallery</h4>
      <div className="grid grid-cols-2 gap-3">
        {projects.slice(0, 4).map((p, i) => (
          <DraggableCard key={i} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}

function DraggableCard({ project, index }: { project: any; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current!;
    let startX = 0, startY = 0;

    function pointerDown(e: PointerEvent) {
      dragging.current = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX - offset.current.x;
      startY = e.clientY - offset.current.y;
    }

    function pointerMove(e: PointerEvent) {
      if (!dragging.current) return;
      offset.current.x = e.clientX - startX;
      offset.current.y = e.clientY - startY;
      el.style.transform = `translate(${offset.current.x}px, ${offset.current.y}px) rotate(${offset.current.x / 40}deg)`;
    }

    function pointerUp(e: PointerEvent) {
      dragging.current = false;
      try { el.releasePointerCapture(e.pointerId); } catch { }
      el.style.transition = 'transform 0.4s cubic-bezier(.2,.9,.2,1)';
      el.style.transform = 'translate(0px,0px) rotate(0deg)';
      setTimeout(() => { el.style.transition = ''; }, 400);
      offset.current = { x: 0, y: 0 };
    }

    el.addEventListener('pointerdown', pointerDown);
    window.addEventListener('pointermove', pointerMove);
    window.addEventListener('pointerup', pointerUp);

    return () => {
      el.removeEventListener('pointerdown', pointerDown);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('pointerup', pointerUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-700 p-4 rounded-xl border-2 border-blue-200 dark:border-slate-600 shadow-md cursor-grab active:cursor-grabbing hover:shadow-lg transition"
    >
      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{project.name}</div>
      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 truncate">
        {project.technologies?.slice(0, 2).join(', ')}
      </div>
    </div>
  );
}

function FloatingBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
      <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-gradient-to-tr from-blue-300 via-cyan-300 to-blue-200 opacity-20 blur-3xl animate-blob" />
      <div className="absolute right-[-100px] top-40 w-80 h-80 rounded-full bg-gradient-to-br from-cyan-300 via-blue-300 to-indigo-200 opacity-20 blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute left-1/2 bottom-[-120px] w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-indigo-300 via-blue-200 to-cyan-100 opacity-15 blur-3xl animate-blob animation-delay-4000" />

      <style jsx>{`
        .animate-blob{ animation: blob 14s infinite; }
        .animation-delay-2000{ animation-delay: 2s; }
        .animation-delay-4000{ animation-delay: 4s; }
        @keyframes blob{ 
          0%, 100%{ transform: translateY(0) scale(1); } 
          33%{ transform: translateY(-40px) scale(1.08); } 
          66%{ transform: translateY(20px) scale(0.92); }
        }
      `}</style>
    </div>
  );
}

function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 1.5 + 0.5
      });
    }

    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize);

    let mouse = { x: -9999, y: -9999 };
    function onMove(e: MouseEvent) { mouse.x = e.clientX; mouse.y = e.clientY; }
    window.addEventListener('mousemove', onMove);

    let raf = 0;
    function loop() {
      ctx.clearRect(0, 0, w, h);

      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.vx += (dx / dist) * 0.025;
          p.vy += (dy / dist) * 0.025;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        ctx.beginPath();
        ctx.fillStyle = 'rgba(59,130,246,0.4)';
        ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59,130,246,${(120 - d) / 180})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 w-full h-full -z-20 pointer-events-none opacity-60" />;
}

function BabylonPreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let engine: any;
    let scene: any;

    async function load() {
      try {
        const BABYLON = await import("@babylonjs/core");

        const { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Color3 } =
          BABYLON;

        if (!canvasRef.current) return;

        engine = new Engine(canvasRef.current, true);
        scene = new Scene(engine);

        const camera = new ArcRotateCamera(
          "camera",
          Math.PI / 2,
          Math.PI / 2.5,
          3,
          new Vector3(0, 0, 0),
          scene
        );
        camera.attachControl(canvasRef.current, true);

        new HemisphericLight("light", new Vector3(0, 1, 0), scene);

        const material = new StandardMaterial("mat", scene);
        material.diffuseColor = new Color3(0.3, 0.6, 0.95);

        const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 1 }, scene);
        sphere.material = material;

        engine.runRenderLoop(() => {
          if (scene) scene.render();
        });
      } catch (err) {
        console.warn("Babylon.js failed to load:", err);
      }
    }

    load();

    return () => {
      try {
        engine?.dispose();
      } catch { }
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full rounded-xl opacity-90" />;
}