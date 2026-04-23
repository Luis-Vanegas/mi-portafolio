"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollPercentage } from "@/hooks/useScrollPercentage";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { useTypewriter } from "@/hooks/useTypewriter";
import CyberSphere from "@/components/CyberSphere";
import CustomCursor from "@/components/CustomCursor";
import ParticlesCanvas from "@/components/ParticlesCanvas";
import NavDots from "@/components/NavDots";

/* ── ScrollProgress ── */
function ScrollProgress({ percentage }: { percentage: number }) {
  return (
    <div
      className="fixed right-5 top-1/2 z-50 -translate-y-1/2 flex flex-col items-center gap-2"
      aria-hidden="true"
    >
      <div
        className="relative h-28 w-[2px] rounded-full overflow-hidden"
        style={{ background: "var(--color-cyber-border)" }}
      >
        <div
          className="absolute bottom-0 w-full rounded-full"
          style={{
            height: `${percentage}%`,
            background: "linear-gradient(to top, var(--color-cyber-cyan), var(--color-cyber-purple))",
            transition: "height 0.25s ease-out",
          }}
        />
      </div>
      <span
        className="font-mono text-[9px] tabular-nums"
        style={{ color: "var(--color-cyber-text-dim)" }}
      >
        {Math.round(percentage)}%
      </span>
    </div>
  );
}

/* ── RevealSection ── */
function RevealSection({
  children,
  id,
  className = "",
}: {
  children: React.ReactNode;
  id: string;
  className?: string;
}) {
  const { ref, isVisible } = useSectionReveal(0.1);
  return (
    <section
      ref={ref}
      id={id}
      className={`${isVisible ? "section-visible" : "section-hidden"} ${className}`}
    >
      {children}
    </section>
  );
}

/* ── StatCounter — count-up on viewport enter ── */
function StatCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const spanRef = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        let cur = 0;
        const step = () => {
          cur += Math.ceil(target / 40);
          if (cur >= target) {
            setCount(target);
            return;
          }
          setCount(cur);
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span
      ref={spanRef}
      className="font-display text-3xl font-bold"
      style={{ color: "var(--color-cyber-cyan)" }}
    >
      {count}
      {suffix}
    </span>
  );
}

/* ── Tech badge definitions ── */
const TECH_BADGES = [
  {
    label: "Python",
    angle: 0,
    color: "#3776AB",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
        <path d="M12 2C6.79 2 7.33 4.35 7.33 4.35L7.34 6.79h4.75v.71H5.44S2 7.1 2 12.36s3.01 5.07 3.01 5.07h1.79v-2.44s-.1-3.01 2.96-3.01h5.1s2.86.05 2.86-2.77V5.05S18.17 2 12 2zm-1.41 1.63c.52 0 .93.42.93.93s-.42.93-.93.93-.93-.42-.93-.93.42-.93.93-.93z" />
        <path d="M12 22c5.21 0 4.67-2.35 4.67-2.35l-.01-2.44h-4.75v-.71h6.65S22 16.9 22 11.64s-3.01-5.07-3.01-5.07h-1.79v2.44s.1 3.01-2.96 3.01h-5.1s-2.86-.05-2.86 2.77v4.16S6.83 22 12 22zm1.41-1.63c-.52 0-.93-.42-.93-.93s.42-.93.93-.93.93.42.93.93-.42.93-.93.93z" />
      </svg>
    ),
  },
  {
    label: "React",
    angle: 60,
    color: "#61DAFB",
    svg: (
      <svg viewBox="0 0 24 24" width="22" height="22">
        <circle cx="12" cy="12" r="2.05" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="#61DAFB" strokeWidth="1.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    label: "OpenAI",
    angle: 120,
    color: "#10a37f",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
        <path d="M22.28 9.77a5.87 5.87 0 0 0-.5-4.83 6.03 6.03 0 0 0-6.49-2.87 5.87 5.87 0 0 0-4.42-1.97 6.04 6.04 0 0 0-5.76 4.19 5.87 5.87 0 0 0-3.91 2.84 6.04 6.04 0 0 0 .74 7.08 5.87 5.87 0 0 0 .5 4.83 6.03 6.03 0 0 0 6.49 2.87 5.86 5.86 0 0 0 4.41 1.97 6.04 6.04 0 0 0 5.77-4.19 5.87 5.87 0 0 0 3.91-2.84 6.03 6.03 0 0 0-.74-7.08zM13.37 21.2a4.49 4.49 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .4-.69v-6.73l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.52 4.52 0 0 1-4.5 4.49zm-9.68-4.13a4.49 4.49 0 0 1-.54-3.01l.14.09 4.78 2.76a.78.78 0 0 0 .79 0l5.84-3.37v2.33a.07.07 0 0 1-.03.07L9.9 18.7a4.52 4.52 0 0 1-6.21-1.63zm-1.26-10.5A4.49 4.49 0 0 1 4.78 4.5l-.01.16v5.52a.79.79 0 0 0 .4.69l5.84 3.37-2.02 1.16a.07.07 0 0 1-.07 0L4.14 12.8a4.52 4.52 0 0 1-.71-6.23zm16.6 3.87-5.84-3.37 2.02-1.16a.07.07 0 0 1 .07 0l4.78 2.76a4.52 4.52 0 0 1-.7 7.7v-5.68a.79.79 0 0 0-.33-.25zm2.01-3.02-.14-.08-4.78-2.76a.79.79 0 0 0-.79 0L9.49 8.55V6.22a.07.07 0 0 1 .03-.07l4.78-2.76a4.52 4.52 0 0 1 6.74 4.68v.05zm-12.65 4.17-2.02-1.17a.07.07 0 0 1-.04-.06V4.78a4.52 4.52 0 0 1 7.41-3.47l-.14.08-4.78 2.76a.79.79 0 0 0-.4.69v6.73zm1.1-2.36 2.6-1.5 2.6 1.5v2.99l-2.6 1.5-2.6-1.5V9.23z" />
      </svg>
    ),
  },
  {
    label: "K8s",
    angle: 180,
    color: "#326CE5",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
        <path d="M11.98 2a.93.93 0 0 0-.36.08L4.8 5.19a.92.92 0 0 0-.54.7l-1.2 7.44a.92.92 0 0 0 .22.75l5.02 5.44a.92.92 0 0 0 .68.3h6.04a.92.92 0 0 0 .68-.3l5.02-5.44a.92.92 0 0 0 .22-.75L19.74 5.9a.92.92 0 0 0-.54-.7l-6.82-3.11A.93.93 0 0 0 11.98 2zm0 2.08 6.14 2.8 1.08 6.7-4.52 4.9h-5.4l-4.52-4.9 1.08-6.7 6.14-2.8zm-.04 2.17v3.66l-3.17 1.83.34.59 3.13-1.8v3.62h.67V10.5l3.13 1.8.34-.59L13.1 9.9V6.25h-.67v-.03z" />
      </svg>
    ),
  },
  {
    label: "Docker",
    angle: 240,
    color: "#2496ED",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
        <path d="M13.98 11h1.86v-2h-1.86V11zm-2.52 0h1.86v-2h-1.86V11zm-2.52 0h1.86v-2H8.94V11zm-2.52 0h1.86v-2H6.42V11zm5.04-2.25V6.89h-1.86v1.86H11.46zm9.05 1.1a3.42 3.42 0 0 0-2.32-.5 3.64 3.64 0 0 0-1.5-2.38l-.46-.28-.29.46a3.38 3.38 0 0 0-.43 1.93c0 .46.1.92.3 1.33a4.56 4.56 0 0 1-1.85.32H2.03a4.09 4.09 0 0 0-.78 3.46 5.78 5.78 0 0 0 2.12 3.53 5.25 5.25 0 0 0 3.01.83c5.3 0 9.22-2.5 11.02-7.04a3.73 3.73 0 0 0 2.4.06l.35-.1.1-.36a2.74 2.74 0 0 0-.75-2.26z" />
      </svg>
    ),
  },
  {
    label: "FastAPI",
    angle: 300,
    color: "#009688",
    svg: (
      <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm1 14.93V13h3l-4-7v5H9l4 7z" />
      </svg>
    ),
  },
];

/* ── TechBadge (orbital) ── */
function TechBadge({
  label,
  angle,
  color,
  svg,
  scrollPercentage,
}: {
  label: string;
  angle: number;
  color: string;
  svg: React.ReactNode;
  scrollPercentage: number;
}) {
  const dist = 185;
  const dynamicAngle = angle + scrollPercentage * 1.5;
  const rad = (dynamicAngle * Math.PI) / 180;
  const x = Math.round(Math.cos(rad) * dist * 1000) / 1000;
  const y = Math.round(Math.sin(rad) * dist * 1000) / 1000;

  return (
    <div
      className="absolute flex flex-col items-center gap-1 transition-transform duration-500 ease-out"
      style={{ transform: `translate(${x}px, ${y}px)` }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-full overflow-hidden transition-all duration-300 hover:scale-110"
        style={{
          background: "hsla(220,18%,8%,.85)",
          backdropFilter: "blur(16px)",
          border: `1.5px solid ${color}44`,
          boxShadow: `0 0 12px ${color}22`,
        }}
      >
        {svg}
      </div>
      <span
        className="font-mono text-[8px] uppercase tracking-[.2em]"
        style={{ color: "var(--color-cyber-text-dim)" }}
      >
        {label}
      </span>
    </div>
  );
}

/* ── Projects data ── */
const PROJECTS = [
  {
    name: "Agente RAG Empresarial",
    desc: "Sistema de recuperación aumentada con LLMs para consultas internas de documentos y bases de conocimiento corporativa.",
    tags: ["LangChain", "OpenAI", "Pinecone"],
    gradient: "linear-gradient(135deg, hsl(220,18%,10%), hsl(185,25%,13%))",
    label: "RAG · Agents",
    accent: "185",
  },
  {
    name: "DevOps Orchestrator",
    desc: "Pipeline CI/CD inteligente con monitoreo predictivo y auto-escalado basado en modelos de ML en tiempo real.",
    tags: ["Kubernetes", "Docker", "Python"],
    gradient: "linear-gradient(135deg, hsl(220,18%,10%), hsl(270,20%,14%))",
    label: "MLOps · Infra",
    accent: "270",
  },
  {
    name: "Multi-Agent Framework",
    desc: "Orquestador de agentes especializados que colaboran en tiempo real para resolver tareas de alta complejidad.",
    tags: ["AutoGen", "FastAPI", "Redis"],
    gradient: "linear-gradient(135deg, hsl(220,18%,10%), hsl(145,25%,12%))",
    label: "Multi-Agent",
    accent: "145",
  },
];

const SKILLS = [
  "Python", "LangChain", "OpenAI API", "React", "Kubernetes",
  "FastAPI", "Docker", "PostgreSQL", "RAG", "Agents", "Next.js", "CI/CD",
];

/* ── ProjectCard with 3D tilt ── */
function ProjectCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 12;
    card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg) translateZ(6px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  return (
    <div
      ref={cardRef}
      className="project-card glass-panel overflow-hidden p-6 cursor-pointer"
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative mb-4 h-40 rounded-xl overflow-hidden flex items-center justify-center"
        style={{ background: project.gradient }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsla(${project.accent},80%,60%,.04) 1px, transparent 1px), linear-gradient(90deg, hsla(${project.accent},80%,60%,.04) 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <span
          className="relative z-10 font-mono text-[11px]"
          style={{ color: `hsla(${project.accent},80%,60%,.5)` }}
        >
          //{project.label}
        </span>
      </div>

      <span
        className="font-mono text-[9px] uppercase tracking-[.2em]"
        style={{ color: "var(--color-cyber-cyan)" }}
      >
        Proyecto {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-1 mb-2 font-display text-lg font-semibold text-white">
        {project.name}
      </h3>
      <p
        className="mb-4 text-[13px] leading-relaxed"
        style={{ color: "var(--color-cyber-text-dim)" }}
      >
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
            style={{
              border: "1px solid var(--color-cyber-border)",
              background: "hsla(220,18%,8%,.5)",
              color: "var(--color-cyber-text-dim)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
 * HOME PAGE
 * ═══════════════════════════════════════════ */
export default function HomePage() {
  const scrollPercentage = useScrollPercentage();
  const typewriterText = useTypewriter();

  const heroOpacity = Math.max(1 - scrollPercentage / 25, 0);
  const heroScale = Math.max(1 - scrollPercentage * 0.003, 0.8);
  const sphereRotation = scrollPercentage * 3.6;

  return (
    <main>
      <CustomCursor />
      <ParticlesCanvas />
      <NavDots />
      <ScrollProgress percentage={scrollPercentage} />

      {/* ─── HERO ─── */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* Scan line */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.025]">
          <div
            className="absolute left-0 h-[2px] w-full"
            style={{
              background: "var(--color-cyber-cyan)",
              animation: "scan-line 10s linear infinite",
            }}
          />
        </div>

        {/* BG radials */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, hsla(185,100%,50%,.05) 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 15% 85%, hsla(270,80%,60%,.04) 0%, transparent 50%)",
            }}
          />
        </div>

        {/* Orbital rings */}
        <div
          className="absolute h-[440px] w-[440px] rounded-full"
          style={{
            border: "1px solid hsla(185,100%,50%,.07)",
            transform: `rotate(${sphereRotation}deg)`,
            transition: "transform 0.1s linear",
          }}
        />
        <div
          className="absolute h-[350px] w-[350px] rounded-full"
          style={{
            border: "1px solid hsla(270,80%,60%,.07)",
            transform: `rotate(${-sphereRotation * 0.7}deg)`,
            transition: "transform 0.1s linear",
          }}
        />
        <div
          className="absolute h-[260px] w-[260px] rounded-full"
          style={{
            border: "1px solid hsla(185,100%,50%,.05)",
            transform: `rotate(${sphereRotation * 0.5}deg)`,
            transition: "transform 0.1s linear",
          }}
        />

        {/* Fixed hero content */}
        <div
          className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center"
          style={{
            opacity: heroOpacity,
            transform: `scale(${heroScale})`,
            transition: "transform 0.1s linear",
          }}
        >
          {/* Sphere + badges */}
          <div className="relative mb-8 flex items-center justify-center" style={{ pointerEvents: "all" }}>
            <CyberSphere scrollPercentage={scrollPercentage} size={360} />
            {TECH_BADGES.map((badge) => (
              <TechBadge key={badge.label} {...badge} scrollPercentage={scrollPercentage} />
            ))}
          </div>

          {/* Title with glitch */}
          <h1 className="font-display text-center text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            Luis Rios
            <span
              className="block glitch-accent text-glow"
              style={{ color: "var(--color-cyber-cyan)" }}
              data-text="Vanegas"
            >
              Vanegas
            </span>
          </h1>

          {/* Typewriter */}
          <div
            className="mt-4 font-mono text-xs uppercase tracking-[.3em]"
            style={{ color: "var(--color-cyber-text-muted)" }}
          >
            <span>{typewriterText}</span>
            <span
              className="ml-0.5 inline-block h-[1em] w-0.5 align-text-bottom"
              style={{ background: "var(--color-cyber-cyan)", animation: "blink 1s infinite" }}
            />
          </div>

          {/* Scroll hint */}
          <div className="animate-float absolute bottom-10 flex flex-col items-center gap-2 pointer-events-none">
            <span
              className="font-mono text-[9px] uppercase tracking-[.2em]"
              style={{ color: "var(--color-cyber-text-dim)" }}
            >
              Scroll para explorar
            </span>
            <div
              className="h-8 w-[1px]"
              style={{
                background: "linear-gradient(to bottom, var(--color-cyber-cyan), transparent)",
              }}
            />
          </div>
        </div>

        <div className="h-screen" />
      </section>

      {/* ─── SOBRE MÍ ─── */}
      <RevealSection id="about" className="relative z-[1] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex items-center gap-3">
            <span
              className="font-mono text-[11px] uppercase tracking-[.2em]"
              style={{ color: "var(--color-cyber-cyan)" }}
            >
              01
            </span>
            <div className="cyber-line w-14" />
          </div>
          <h2 className="mb-10 font-display text-4xl font-bold text-white md:text-5xl">
            Sobre{" "}
            <span className="text-glow" style={{ color: "var(--color-cyber-cyan)" }}>
              Mí
            </span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Text + photo + skills */}
            <div>
              {/* Profile photo */}
              <div className="mb-8 flex justify-center">
                <div className="relative h-40 w-40">
                  <div
                    className="absolute rounded-full"
                    style={{
                      inset: "-6px",
                      border: "1.5px solid var(--color-cyber-cyan)",
                      animation: "spin-slow 8s linear infinite",
                      opacity: 0.5,
                    }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{
                      inset: "-14px",
                      border: "1px dashed hsla(185,100%,50%,.2)",
                      animation: "spin-slow 14s linear infinite reverse",
                    }}
                  />
                  <img
                    src="/mia.jpeg"
                    alt="Luis Rios Vanegas"
                    className="relative z-10 h-40 w-40 rounded-full object-cover object-top"
                    style={{
                      border: "2px solid hsla(185,100%,50%,.3)",
                      boxShadow:
                        "0 0 30px hsla(185,100%,50%,.15), 0 0 60px hsla(185,100%,50%,.07)",
                    }}
                  />
                  <div className="profile-scan absolute inset-0 z-20 overflow-hidden rounded-full pointer-events-none" />
                </div>
              </div>

              <p
                className="mb-4 text-base leading-loose"
                style={{ color: "var(--color-cyber-text-muted)" }}
              >
                Soy un arquitecto de soluciones inteligentes que conecta el mundo de la
                Inteligencia Artificial con la ingeniería de software de alto rendimiento.
                Mi misión es orquestar agentes de IA para resolver problemas complejos del
                mundo real.
              </p>
              <p
                className="mb-6 text-base leading-loose"
                style={{ color: "var(--color-cyber-text-muted)" }}
              >
                Con experiencia en desarrollo full-stack, DevOps y modelos de lenguaje,
                transformo ideas abstractas en sistemas funcionales que escalan.
              </p>

              {/* Skills chips */}
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="skill-chip rounded-full px-3 py-1 font-mono text-[11px] tracking-[.05em] cursor-default transition-all duration-300"
                    style={{
                      border: "1px solid hsla(185,100%,50%,.15)",
                      background: "hsla(185,100%,50%,.04)",
                      color: "var(--color-cyber-text-muted)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats panel */}
            <div className="glass-panel flex flex-col gap-0 p-8">
              {[
                { label: "Años de experiencia", icon: "⏳", count: 5, suffix: "+" },
                { label: "Proyectos completados", icon: "🚀", count: 30, suffix: "+" },
                { label: "Tecnologías dominadas", icon: "⚡", count: 15, suffix: "+" },
              ].map((stat, i, arr) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between py-5"
                  style={{
                    borderBottom:
                      i < arr.length - 1
                        ? "1px solid hsla(185,100%,50%,.07)"
                        : "none",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{stat.icon}</span>
                    <span
                      className="text-sm"
                      style={{ color: "var(--color-cyber-text-muted)" }}
                    >
                      {stat.label}
                    </span>
                  </div>
                  <StatCounter target={stat.count} suffix={stat.suffix} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ─── PROYECTOS ─── */}
      <RevealSection id="projects" className="relative z-[1] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex items-center gap-3">
            <span
              className="font-mono text-[11px] uppercase tracking-[.2em]"
              style={{ color: "var(--color-cyber-cyan)" }}
            >
              02
            </span>
            <div className="cyber-line w-14" />
          </div>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            Mis{" "}
            <span
              style={{
                color: "var(--color-cyber-purple)",
                textShadow:
                  "0 0 10px hsla(270,80%,60%,.5), 0 0 40px hsla(270,80%,60%,.2)",
              }}
            >
              Proyectos
            </span>
          </h2>
          <p
            className="mt-4 mb-10 max-w-xl text-base leading-loose"
            style={{ color: "var(--color-cyber-text-muted)" }}
          >
            Cada proyecto es un nexo entre creatividad y tecnología. Sistemas que
            piensan, interfaces que inspiran.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ─── CONTACTO ─── */}
      <RevealSection
        id="contact"
        className="relative z-[1] flex min-h-screen items-center justify-center px-6 py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span
              className="font-mono text-[11px] uppercase tracking-[.2em]"
              style={{ color: "var(--color-cyber-cyan)" }}
            >
              03
            </span>
            <div className="cyber-line w-14" />
          </div>

          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            Conectemos
          </h2>
          <p
            className="mx-auto mt-6 max-w-sm text-base leading-loose"
            style={{ color: "var(--color-cyber-text-muted)" }}
          >
            ¿Tenés un proyecto donde la IA puede marcar la diferencia? Hablemos.
            Estoy siempre abierto a nuevas colaboraciones y desafíos técnicos.
          </p>

          <a
            href="mailto:Luis2020sj@gmail.com"
            className="group mt-10 inline-flex items-center gap-3 rounded-full font-mono text-[11px] uppercase tracking-[.2em] transition-all duration-300 hover:shadow-glow-md"
            style={{
              padding: "1rem 2rem",
              border: "1px solid hsla(185,100%,50%,.3)",
              background: "hsla(185,100%,50%,.05)",
              color: "var(--color-cyber-cyan)",
            }}
          >
            <span>Iniciar Contacto</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

          {/* Social links */}
          <div className="mt-12 flex justify-center gap-5">
            <a
              href="https://github.com/Luis-Vanegas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: "1px solid var(--color-cyber-border)",
                background: "hsla(220,18%,8%,.4)",
                color: "var(--color-cyber-text-dim)",
              }}
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/luis-alberto-r%C3%ADos-vanegas-056aa4252/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5"
              style={{
                border: "1px solid var(--color-cyber-border)",
                background: "hsla(220,18%,8%,.4)",
                color: "var(--color-cyber-text-dim)",
              }}
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM3.56 20.45h3.56V9H3.56v11.45z" />
              </svg>
            </a>
          </div>

          <footer
            className="mt-20 border-t pt-6"
            style={{ borderColor: "hsla(185,100%,50%,.07)" }}
          >
            <p
              className="font-mono text-[11px]"
              style={{ color: "var(--color-cyber-text-dim)" }}
            >
              © 2026 Luis Rios Vanegas — Orquestador de IA
            </p>
          </footer>
        </div>
      </RevealSection>
    </main>
  );
}
