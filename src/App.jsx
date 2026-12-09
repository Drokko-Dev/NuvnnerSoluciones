import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  KeyRound,
  Mail,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, COLLABORATORS } from "./data/nuvnnerData";
import fotoJaime from "./assets/foto_animada_jaime.png";

const TABS = [
  { key: "all", label: "Todos" },
  { key: "app", label: "Aplicaciones" },
  { key: "web", label: "Sitios Web" },
];

function getStatusDescription(status) {
  const normalized = status.toLowerCase();
  if (normalized.includes("producción")) {
    return "Sitio activo operando en producción con dominio propio.";
  }
  if (normalized.includes("beta")) {
    return "Registro abierto para probar. Avísame si la vas a usar seguido.";
  }
  if (normalized.includes("demo")) {
    return "Proyecto terminado y funcional alojado en entorno gratuito (.vercel.app).";
  }
  if (normalized.includes("evolución")) {
    return "Aplicación operativa con mejoras y funciones nuevas en curso.";
  }
  if (normalized.includes("personal")) {
    return "Entorno privado de uso personalizado; puedes revisarlo desde el acceso Demo.";
  }
  return "Estado actual del despliegue.";
}

function StatusBadge({ status, category, customNote }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const normalized = status.toLowerCase();
  const isOpenBeta = normalized.includes("beta");
  const isProduction = normalized.includes("producción");
  const description = customNote || getStatusDescription(status);

  const renderBadgeContent = () => {
    if (isProduction) {
      return (
        <span className="inline-flex cursor-help items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-sky-300 transition hover:border-sky-400/45">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          {status}
        </span>
      );
    }

    if (isOpenBeta) {
      return (
        <span className="inline-flex cursor-help items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-emerald-300/90 transition hover:border-emerald-500/40">
          <span className="relative flex h-1.5 w-1.5 items-center justify-center">
            <motion.span
              animate={{ scale: [1, 2.1, 1], opacity: [0.55, 0, 0.55] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-emerald-400"
            />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          {status}
        </span>
      );
    }

    return (
      <span className="inline-flex cursor-help items-center gap-1.5 px-1 text-[11px] text-zinc-500 transition hover:text-zinc-300">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            category === "app" ? "bg-amber-400/70" : "bg-zinc-600"
          }`}
        />
        <span className="underline decoration-zinc-700 decoration-dotted underline-offset-4">
          {status}
        </span>
      </span>
    );
  };

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={() => setShowTooltip((prev) => !prev)}
    >
      {renderBadgeContent()}

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 w-60 rounded-md border border-zinc-800 bg-[#121215] px-3 py-2 text-[11px] leading-relaxed text-zinc-300 shadow-xl"
          >
            {description}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Cantidad proporcional al ancho de pantalla para no saturar en móvil
    const particleCount = Math.min(45, Math.max(22, Math.floor(width / 32)));

    const particles = Array.from({ length: particleCount }, () => {
      const isAccent = Math.random() < 0.16; // ~16% en celeste suave como el logo
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.6, // Entre 0.6px y 1.7px
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.2 + 0.06), // Flotan suavemente hacia arriba
        baseAlpha: Math.random() * 0.28 + 0.12,
        pulseSpeed: Math.random() * 0.015 + 0.005,
        pulseOffset: Math.random() * Math.PI * 2,
        color: isAccent ? "56, 189, 248" : "244, 244, 245",
      };
    });

    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame += 1;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -10) p.y = height + 10;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const twinkle = Math.sin(frame * p.pulseSpeed + p.pulseOffset) * 0.08;
        const alpha = Math.max(0.05, Math.min(0.45, p.baseAlpha + twinkle));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

export default function App() {
  const [filter, setFilter] = useState("all");
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const filteredProjects = PROJECTS.filter((project) =>
    filter === "all" ? true : project.category === filter
  );

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-zinc-200 selection:bg-zinc-200 selection:text-zinc-950">
      {/* Iluminación cenital sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.06),transparent)]"
      />
    
    {/* Partículas ambientales */}
      <AmbientParticles />
      

      {/* HEADER MINIMALISTA */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/70 bg-[#09090B]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="group inline-flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight text-white"
            >
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-md">
                <img
                  src="/logo-nuvnner.jpeg"
                  alt="Nuvnner"
                  className="h-full w-full scale-[1.75] object-cover object-center mix-blend-lighten transition-transform duration-200 group-hover:scale-[1.85]"
                />
              </div>
              <span>{PROFILE.brand}</span>
            </a>
            <span className="hidden text-zinc-700 sm:inline">/</span>
            <span className="hidden text-xs text-zinc-500 sm:inline">
              {PROFILE.creator}
            </span>
          </div>

          <nav className="flex items-center gap-5 text-xs text-zinc-400">
            <a href="#indice" className="transition hover:text-white">
              Proyectos
            </a>
            <a href="#uso" className="transition hover:text-white">
              Uso y cuentas
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 transition hover:decoration-white"
            >
              Contacto
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6">
        {/* HERO EDITORIAL */}
        <section className="pt-20 pb-16 sm:pt-28 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs text-zinc-500">
              Santiago, Chile — Datos & Desarrollo Web
            </p>

            <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-[42px] sm:leading-[1.12]">
              Aplicaciones web, herramientas internas y sitios construidos por{" "}
              <span className="text-zinc-400">{PROFILE.creator}.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              Soy Ingeniero Civil Industrial y Analista de Business Intelligence.
              En <span className="font-mono text-sm text-zinc-200">Nuvnner</span>{" "}
              alojo los sistemas, experimentos y sitios web que construyo para
              resolver problemas concretos, combinando lógica de datos con
              desarrollo asistido por IA para llevar ideas a producción rápido.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
              <a
                href="#indice"
                className="rounded-md bg-zinc-100 px-4 py-2 font-medium text-zinc-950 transition hover:bg-white"
              >
                Ver despliegues
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-white"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* ÍNDICE INTERACTIVO DE PROYECTOS */}
        <section id="indice" className="border-t border-zinc-800/80 py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-white">
                Índice de proyectos
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">
                Despliegues activos en producción, entornos de prueba y demos.
              </p>
            </div>

            {/* Pestañas con indicador físico deslizante */}
            <div className="flex items-center gap-1 border-b border-zinc-800/80 sm:border-none">
              {TABS.map((tab) => {
                const isActive = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
                    className={`relative px-3 py-1.5 text-xs font-medium transition ${
                      isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-zinc-800/80"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lista tipo directorio técnico */}
          <div className="mt-8 divide-y divide-zinc-800/70 border-y border-zinc-800/70">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  key={project.id}
                  className="group py-5 transition-colors hover:bg-zinc-900/35 sm:px-3"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="max-w-xl">
                      <div className="flex flex-wrap items-center gap-3.5">
                        <h3 className="text-base font-medium text-zinc-100 transition group-hover:text-white">
                          {project.title}
                        </h3>

                        <StatusBadge
                          status={project.status}
                          category={project.category}
                          customNote={project.statusNote}
                        />
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500">
                        {project.stack.map((tech, index) => (
                          <span key={tech}>
                            {tech}
                            {index < project.stack.length - 1 && (
                              <span className="ml-3 text-zinc-700">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Acciones a la derecha */}
                    <div className="flex shrink-0 items-center gap-3 sm:pt-0.5">
                      {project.demoAccess && (
                        <button
                          onClick={() => setSelectedDemo(project)}
                          className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                        >
                          <KeyRound className="h-3 w-3 text-zinc-400" />
                          Demo
                        </button>
                      )}

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition hover:text-white"
                      >
                        Visitar
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* NOTA SOBRE CUENTAS Y USO */}
        <section id="uso" className="py-10">
          <div className="border-l-2 border-zinc-700 pl-5">
            <h3 className="text-sm font-medium text-zinc-200">
              Sobre el uso de las aplicaciones y cuentas abiertas
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Varias de estas aplicaciones nacieron para uso personal o para
              probar ideas en producción. En las que tienen registro abierto
              puedes crearte una cuenta sin problema y probarlas;{" "}
              <span className="text-zinc-200">
                si alguna te sirve y la vas a usar seguido, escríbeme para estar
                al tanto
              </span>{" "}
              y no reiniciar o dar de baja ese entorno sin avisarte.
            </p>
          </div>
        </section>

        {/* AUTOR Y FUTUROS COLABORADORES */}
        <section className="border-t border-zinc-800/80 py-14">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div className="max-w-md">
              <h2 className="text-sm font-medium text-white">Detrás de Nuvnner</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Un espacio para construir software funcional desde la lógica de
                datos y negocio, manteniendo interfaces simples y rápidas.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-zinc-700/80">
                  <img
                    src={fotoJaime}
                    alt="Jaime Vega"
                    className="h-full w-full scale-[1.06] object-cover"
                  />
                </div>

                <div>
                  <p className="font-medium text-zinc-100">{PROFILE.creator}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{PROFILE.role}</p>
                </div>
              </div>

              {COLLABORATORS.length > 0 && (
                <div className="border-t border-zinc-800/80 pt-3">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Colaboradores
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    {COLLABORATORS.map((person) => (
                      <li key={person.name} className="text-zinc-300">
                        {person.name}{" "}
                        <span className="text-zinc-500">— {person.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER SOBRIO */}
      <footer className="relative z-10 border-t border-zinc-800/80 py-10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.brand}.app — {PROFILE.creator}
          </p>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Correo"
              title={PROFILE.email}
              className="text-zinc-400 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="text-zinc-400 transition hover:text-white"
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* MODAL DE ACCESO DEMO */}
      <AnimatePresence>
        {selectedDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setSelectedDemo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 450, damping: 32 }}
              className="w-full max-w-md rounded-lg border border-zinc-800 bg-[#0E0E11] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Credenciales de prueba — {selectedDemo.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedDemo(null)}
                  className="rounded p-1 text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {selectedDemo.demoAccess.note}
              </p>

              <div className="mt-5 divide-y divide-zinc-800/80 rounded-md border border-zinc-800 bg-[#09090B]">
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-zinc-500">
                      Usuario
                    </span>
                    <span className="font-mono text-xs text-zinc-200">
                      {selectedDemo.demoAccess.email}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      handleCopy(selectedDemo.demoAccess.email, "email")
                    }
                    className="rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                    title="Copiar usuario"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-zinc-500">
                      Contraseña
                    </span>
                    <span className="font-mono text-xs text-zinc-200">
                      {selectedDemo.demoAccess.password}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      handleCopy(selectedDemo.demoAccess.password, "password")
                    }
                    className="rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                    title="Copiar contraseña"
                  >
                    {copiedField === "password" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedDemo(null)}
                  className="px-3 py-1.5 text-xs text-zinc-400 transition hover:text-white"
                >
                  Cancelar
                </button>
                <a
                  href={selectedDemo.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition hover:bg-white"
                >
                  Visitar sitio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}