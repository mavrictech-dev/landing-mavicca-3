"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  ClipboardCheck,
  Factory,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Recycle,
  SearchCheck,
  Send,
  ShieldCheck,
  Sprout,
  Trees,
  UsersRound,
  Waves,
} from "lucide-react";

type Palette = {
  name: string;
  label: string;
  vars: CSSProperties & Record<`--${string}`, string>;
};

const palettes: Palette[] = [
  {
    name: "bosque",
    label: "Bosque",
    vars: {
      "--bg": "#f7f2e8",
      "--surface": "#fffaf1",
      "--primary": "#0d3f35",
      "--primary-2": "#155c48",
      "--accent": "#b9c99a",
      "--accent-2": "#d9cfab",
      "--muted": "#587268",
      "--leaf-1": "#155c48",
      "--leaf-2": "#7fa35a",
      "--leaf-3": "#c0b47a",
    },
  },
  {
    name: "selva",
    label: "Selva",
    vars: {
      "--bg": "#eef6ea",
      "--surface": "#fbfff7",
      "--primary": "#123d25",
      "--primary-2": "#277447",
      "--accent": "#9cc96f",
      "--accent-2": "#d5e8bd",
      "--muted": "#526b58",
      "--leaf-1": "#277447",
      "--leaf-2": "#8ccf5a",
      "--leaf-3": "#c5df8c",
    },
  },
  {
    name: "agua",
    label: "Agua",
    vars: {
      "--bg": "#edf7f3",
      "--surface": "#fafffc",
      "--primary": "#073b3a",
      "--primary-2": "#116466",
      "--accent": "#8ac6b6",
      "--accent-2": "#cfe8df",
      "--muted": "#4d716f",
      "--leaf-1": "#116466",
      "--leaf-2": "#5db8a5",
      "--leaf-3": "#9fd8c7",
    },
  },
  {
    name: "tierra",
    label: "Tierra",
    vars: {
      "--bg": "#f8f0e2",
      "--surface": "#fffaf0",
      "--primary": "#3c351f",
      "--primary-2": "#6b6d36",
      "--accent": "#c0a96f",
      "--accent-2": "#eadfbd",
      "--muted": "#746b55",
      "--leaf-1": "#6b6d36",
      "--leaf-2": "#a18f4f",
      "--leaf-3": "#d0b875",
    },
  },
];

const nav = ["Inicio", "Quiénes somos", "Servicios", "Contacto"];

const stats = [
  { icon: Award, value: "15+", label: "Años de experiencia" },
  { icon: ClipboardCheck, value: "250+", label: "Proyectos ejecutados" },
  { icon: UsersRound, value: "10+", label: "Sectores atendidos" },
  { icon: ShieldCheck, value: "100%", label: "Cumplimiento y sostenibilidad" },
];

const values = [
  { icon: Sprout, title: "Integridad", text: "Ética, transparencia y trazabilidad en cada decisión." },
  { icon: Recycle, title: "Rigor técnico", text: "Soluciones diseñadas con evidencia y normativa vigente." },
  { icon: Trees, title: "Sostenibilidad", text: "Equilibrio ambiental, social y económico." },
  { icon: UsersRound, title: "Cercanía", text: "Acompañamiento claro desde diagnóstico hasta seguimiento." },
];

const timeline = [
  ["2010", "Inicio de operaciones con foco en gestión y cumplimiento."],
  ["2014", "Expansión de servicios de consultoría ambiental integral."],
  ["2018", "Fortalecimiento del equipo multidisciplinario."],
  ["2022", "Implementación de soluciones basadas en sostenibilidad."],
  ["2024+", "Alianzas y resultados medibles para nuevos sectores."],
];

const methodology = [
  { icon: ClipboardCheck, label: "Diagnóstico integral" },
  { icon: SearchCheck, label: "Diseño de soluciones" },
  { icon: BadgeCheck, label: "Gestión y acompañamiento" },
  { icon: Waves, label: "Monitoreo y evaluación" },
  { icon: Factory, label: "Mejora continua" },
];

const services = [
  { icon: Sprout, title: "Monitoreo ambiental", text: "Programas para agua, aire, suelo, ruido y biodiversidad." },
  { icon: Recycle, title: "Gestión de residuos", text: "Manejo integral de residuos sólidos, peligrosos y especiales." },
  { icon: ClipboardCheck, title: "Instrumentos de gestión", text: "EIA, PMA, PUEAA y planes de prevención y control." },
  { icon: ShieldCheck, title: "Cumplimiento normativo", text: "Evaluación legal ambiental y cierre de brechas." },
  { icon: SearchCheck, title: "Auditorías ambientales", text: "Auditorías de desempeño, cumplimiento y mejora continua." },
  { icon: GraduationCap, title: "Capacitación", text: "Formación ambiental para equipos operativos y directivos." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const fallingLeaves = [
  { x: "3%", size: "46px", delay: "-1s", duration: "11s", drift: "160px", color: "var(--leaf-1)", spin: "3.8s" },
  { x: "8%", size: "30px", delay: "-7s", duration: "13s", drift: "-120px", color: "var(--leaf-2)", spin: "4.2s" },
  { x: "13%", size: "54px", delay: "-4s", duration: "15s", drift: "180px", color: "var(--leaf-3)", spin: "4.8s" },
  { x: "19%", size: "34px", delay: "-10s", duration: "12s", drift: "-140px", color: "var(--leaf-1)", spin: "3.9s" },
  { x: "25%", size: "44px", delay: "-5s", duration: "14s", drift: "150px", color: "var(--leaf-2)", spin: "4.4s" },
  { x: "31%", size: "28px", delay: "-2s", duration: "10s", drift: "-105px", color: "var(--leaf-3)", spin: "3.5s" },
  { x: "37%", size: "52px", delay: "-8s", duration: "16s", drift: "190px", color: "var(--leaf-1)", spin: "5s" },
  { x: "43%", size: "36px", delay: "-3s", duration: "12s", drift: "-130px", color: "var(--leaf-2)", spin: "4s" },
  { x: "49%", size: "48px", delay: "-11s", duration: "15s", drift: "170px", color: "var(--leaf-3)", spin: "4.7s" },
  { x: "55%", size: "32px", delay: "-6s", duration: "11s", drift: "-115px", color: "var(--leaf-1)", spin: "3.7s" },
  { x: "61%", size: "56px", delay: "-9s", duration: "17s", drift: "200px", color: "var(--leaf-2)", spin: "5.2s" },
  { x: "67%", size: "38px", delay: "-12s", duration: "13s", drift: "-150px", color: "var(--leaf-3)", spin: "4.3s" },
  { x: "73%", size: "50px", delay: "-4s", duration: "14s", drift: "165px", color: "var(--leaf-1)", spin: "4.9s" },
  { x: "79%", size: "33px", delay: "-8s", duration: "12s", drift: "-125px", color: "var(--leaf-2)", spin: "3.8s" },
  { x: "85%", size: "58px", delay: "-13s", duration: "16s", drift: "185px", color: "var(--leaf-3)", spin: "5.1s" },
  { x: "92%", size: "40px", delay: "-3s", duration: "13s", drift: "-170px", color: "var(--leaf-1)", spin: "4.5s" },
];

const windGusts = [
  { top: "18%", delay: "-1s", duration: "9s", width: "260px" },
  { top: "37%", delay: "-5s", duration: "11s", width: "340px" },
  { top: "61%", delay: "-3s", duration: "10s", width: "300px" },
  { top: "78%", delay: "-7s", duration: "12s", width: "380px" },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={light ? "inline-flex rounded-2xl bg-white/95 p-3 shadow-sm" : "inline-flex"}>
      <Image
        src="/logo-completo.png"
        alt="MAVICCA Consultoría y Servicios Ambientales"
        width={260}
        height={86}
        priority={!light}
        className={`h-auto object-contain ${light ? "w-[220px] lg:w-[260px]" : "w-[150px] sm:w-[180px] lg:w-[210px]"}`}
      />
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <p className="mb-4 text-sm font-bold uppercase tracking-[.18em] text-[var(--primary-2)]">{children}</p>;
}

function IconBubble({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="mx-auto -mt-10 grid size-20 place-items-center rounded-full border border-[var(--accent-2)] bg-[var(--bg)] shadow-soft">
      <Icon className="size-10 text-[var(--primary-2)]" strokeWidth={1.7} />
    </div>
  );
}

function PaletteSwitcher({ active, onChange }: { active: string; onChange: (name: string) => void }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-[var(--accent-2)] bg-white/75 px-3 py-2 shadow-sm backdrop-blur">
      <span className="hidden text-xs font-bold uppercase tracking-[.16em] text-[var(--muted)] sm:inline">Paleta</span>
      <select
        value={active}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border-0 bg-[var(--primary)] py-2 pl-3 pr-8 text-sm font-bold text-white shadow-none outline-none ring-0 focus:ring-2 focus:ring-[var(--accent)]"
        aria-label="Cambiar paleta de colores"
      >
        {palettes.map((palette) => (
          <option key={palette.name} value={palette.name}>
            {palette.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function FallingLeaves() {
  return (
    <div className="falling-leaves" aria-hidden="true">
      {windGusts.map((gust, index) => (
        <span
          key={`gust-${index}`}
          className="wind-gust"
          style={
            {
              "--gust-top": gust.top,
              "--gust-delay": gust.delay,
              "--gust-duration": gust.duration,
              "--gust-width": gust.width,
            } as CSSProperties
          }
        />
      ))}
      {fallingLeaves.map((leaf, index) => (
        <span
          key={`${leaf.x}-${index}`}
          className="falling-leaf"
          style={
            {
              "--leaf-x": leaf.x,
              "--leaf-size": leaf.size,
              "--leaf-delay": leaf.delay,
              "--leaf-duration": leaf.duration,
              "--leaf-drift": leaf.drift,
              "--leaf-color": leaf.color,
              "--leaf-spin": leaf.spin,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 64 64" className="falling-leaf__shape">
            <path
              d="M52.5 7.5C32.7 9.3 17.8 20.4 12.8 35.4 9.9 44.1 12.6 52.1 19.2 55.8 25.7 59.5 34.3 57 40.6 49.6 49.3 39.4 53.4 22.8 52.5 7.5Z"
              fill="currentColor"
            />
            <path
              d="M18 51C27.6 38.2 36.7 26.9 50.5 10"
              fill="none"
              stroke="rgba(255,255,255,.72)"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <path
              d="M28 39c-4.5-.5-8.3-2.2-11.2-5.2M35.5 29.2c-5.2.2-9.4-1-12.9-3.8M41.6 20.2c-4 .3-7.2-.4-9.9-2.2"
              fill="none"
              stroke="rgba(255,255,255,.5)"
              strokeLinecap="round"
              strokeWidth="2.2"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, x: 28 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative min-h-[460px] overflow-hidden rounded-bl-[7rem] bg-[linear-gradient(135deg,var(--accent-2),#dfe8d4_40%,var(--primary-2))] shadow-soft lg:min-h-[620px]"
    >
      <div className="absolute inset-0 leaf-grid opacity-60" />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-12 top-12 h-56 w-72 rounded-[45%] bg-white/35 blur-2xl"
      />
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-[linear-gradient(180deg,transparent,rgba(13,63,53,.86))]" />
      <svg viewBox="0 0 800 620" className="absolute inset-0 h-full w-full" role="img" aria-label="Paisaje ambiental con equipo consultor">
        <path d="M0 420 C120 330 190 360 290 270 C400 170 500 250 610 140 C690 80 760 110 820 70 L820 650 L0 650Z" fill="rgba(13,63,53,.28)" />
        <path d="M0 500 C150 430 280 455 410 385 C530 320 640 390 820 300 L820 650 L0 650Z" fill="rgba(13,63,53,.42)" />
        <path d="M40 520 C180 480 260 510 380 470 C500 430 630 485 780 420" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="24" strokeLinecap="round" />
      </svg>
      <div className="absolute bottom-20 right-6 grid grid-cols-3 gap-4 sm:right-16">
        {["Auditoría", "Monitoreo", "Permisos"].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.15 }}
            className="w-24 rounded-3xl border border-white/25 bg-white/18 p-3 text-center text-xs font-bold text-white shadow-glow backdrop-blur md:w-32"
          >
            <div className="mx-auto mb-3 size-12 rounded-full bg-white/90" />
            {item}
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="absolute left-8 top-8 rounded-3xl border border-white/30 bg-white/80 p-5 shadow-soft backdrop-blur md:left-12 md:top-14"
      >
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--primary-2)]">Reporte vivo</p>
        <p className="mt-2 max-w-48 text-sm text-[var(--muted)]">Indicadores ambientales, riesgos y acciones en un solo tablero.</p>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [paletteName, setPaletteName] = useState("bosque");
  const currentPalette = useMemo(() => palettes.find((item) => item.name === paletteName) ?? palettes[0], [paletteName]);

  return (
    <main style={currentPalette.vars} className="min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--primary)]">
      <FallingLeaves />
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-[var(--accent-2)] bg-[var(--surface)]/92 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-8 font-semibold text-[var(--primary)] lg:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="relative transition hover:text-[var(--primary-2)] first:after:absolute first:after:-bottom-2 first:after:left-0 first:after:h-1 first:after:w-full first:after:rounded-full first:after:bg-[var(--primary-2)]">
                {item}
              </a>
            ))}
          </div>
          <div className="hidden sm:block"><PaletteSwitcher active={paletteName} onChange={setPaletteName} /></div>
          <a href="#contacto" className="hidden items-center gap-3 rounded-2xl bg-[var(--primary)] px-5 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[var(--primary-2)] xl:flex">
            Solicitar asesoría <ArrowRight className="size-5" />
          </a>
          <div className="sm:hidden"><PaletteSwitcher active={paletteName} onChange={setPaletteName} /></div>
          <Menu className="hidden size-7 text-[var(--primary)] max-lg:block" />
        </div>
      </nav>

      <section id="inicio" className="relative noise">
        <div className="absolute inset-0 bg-leaf-radial" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-28 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:pb-20 lg:pt-32">
          <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }} className="relative z-10">
            <motion.p variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-2)] bg-white/70 px-4 py-2 text-sm font-bold text-[var(--primary-2)] shadow-sm">
              <Leaf className="size-4" /> Consultoría ambiental estratégica
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl font-bold leading-[.98] tracking-tight text-[var(--primary)] md:text-7xl">
              Consultoría ambiental para decisiones responsables y crecimiento sostenible.
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              Acompañamos a organizaciones de todos los sectores para gestionar su impacto, cumplir la normativa y generar valor ambiental y social.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#servicios" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[var(--primary)] px-7 py-4 font-bold text-white shadow-soft transition hover:-translate-y-1 hover:bg-[var(--primary-2)]">
                <Leaf className="size-5" /> Conoce nuestros servicios
              </a>
              <a href="#contacto" className="inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-[var(--primary)] px-7 py-4 font-bold text-[var(--primary)] transition hover:-translate-y-1 hover:bg-white/70">
                <MessageCircle className="size-5" /> Habla con un especialista
              </a>
            </motion.div>
          </motion.div>
          <HeroVisual />
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="relative z-10 mx-auto -mb-12 max-w-6xl px-5">
          <div className="grid overflow-hidden rounded-3xl bg-[var(--primary)] text-white shadow-soft md:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-5 border-white/25 p-7 md:border-r md:last:border-r-0">
                <Icon className="size-12 shrink-0 text-[var(--accent)]" strokeWidth={1.6} />
                <div>
                  <p className="font-serif text-5xl font-bold">{value}</p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-white/82">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="quiénes-somos" className="relative px-5 pb-20 pt-28 lg:px-8">
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-[var(--accent-2)]/45 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1fr_.95fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} transition={{ staggerChildren: 0.1 }} className="relative">
            <motion.div variants={fadeUp}><SectionLabel>Quiénes somos</SectionLabel></motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold leading-tight md:text-5xl">Expertos en gestión ambiental con visión estratégica y enfoque práctico.</motion.h2>
            <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">Somos un equipo multidisciplinario que combina conocimiento técnico, experiencia normativa y mirada de negocio para convertir la sostenibilidad en decisiones concretas.</motion.p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {values.map(({ icon: Icon, title, text }) => (
                <motion.div key={title} variants={fadeUp} className="flex gap-4 rounded-3xl border border-[var(--accent-2)] bg-[var(--surface)] p-6 shadow-sm">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--accent-2)]">
                    <Icon className="size-7 text-[var(--primary-2)]" />
                  </div>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative grid gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ staggerChildren: 0.08 }} className="rounded-[2rem] border border-[var(--accent-2)] bg-[var(--surface)] p-7 shadow-soft">
              <SectionLabel>Nuestra trayectoria</SectionLabel>
              <div className="relative space-y-7 border-l border-[var(--accent)] pl-7">
                {timeline.map(([year, text]) => (
                  <motion.div key={year} variants={fadeUp} className="relative">
                    <span className="absolute -left-[35px] top-1 size-4 rounded-full bg-[var(--primary-2)] ring-4 ring-[var(--surface)]" />
                    <h3 className="font-serif text-2xl font-bold">{year}</h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-[2rem] border border-[var(--accent-2)] bg-[var(--surface)] p-7 shadow-soft">
              <SectionLabel>Nuestra metodología</SectionLabel>
              <div className="grid gap-4 sm:grid-cols-2">
                {methodology.map(({ icon: Icon, label }) => (
                  <motion.div key={label} variants={fadeUp} className="rounded-2xl bg-[var(--bg)] p-5 text-center">
                    <Icon className="mx-auto mb-2 size-8 text-[var(--primary-2)]" />
                    <p className="text-sm font-bold">{label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="servicios" className="relative bg-[var(--surface)] px-5 py-20 lg:px-8">
        <div className="absolute -left-28 top-8 size-80 rounded-full bg-[var(--accent-2)] opacity-45 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
            <motion.div variants={fadeUp} className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-white shadow-sm">
              <Image
                src="/logo-simple.png"
                alt="Isotipo MAVICCA"
                width={44}
                height={44}
                className="size-11 object-contain"
              />
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-5xl font-bold">Servicios</motion.h2>
            <motion.div variants={fadeUp} className="mx-auto my-5 h-1 w-20 rounded-full bg-[var(--primary-2)]" />
            <motion.p variants={fadeUp} className="text-[var(--muted)]">Soluciones ambientales integrales para organizaciones comprometidas con la sostenibilidad y el cumplimiento.</motion.p>
          </motion.div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon, title, text }, index) => (
              <motion.article key={title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group rounded-3xl border border-[var(--accent-2)] bg-[var(--bg)] p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-soft">
                <IconBubble icon={icon} />
                <h3 className="mt-8 font-serif text-2xl font-bold leading-tight">{title}</h3>
                <p className="mt-4 leading-7 text-[var(--muted)]">{text}</p>
                <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[var(--accent)] transition group-hover:w-24 group-hover:bg-[var(--primary-2)]" />
              </motion.article>
            ))}
          </div>
          <div className="mt-14 grid rounded-2xl bg-[var(--primary)] p-5 text-white md:grid-cols-5">
            {["Enfoque técnico", "Cumplimiento", "Resultados medibles", "Acompañamiento", "Confianza"].map((item) => (
              <div key={item} className="flex items-center justify-center gap-3 border-white/20 py-4 md:border-r md:last:border-r-0">
                <BadgeCheck className="size-6 text-[var(--accent)]" /> <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="relative px-5 py-20 lg:px-8">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-bl-full bg-[var(--accent-2)] opacity-45 blur-2xl" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr_.85fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <SectionLabel>Contacto</SectionLabel>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl font-bold leading-tight md:text-5xl">Hablemos de cómo podemos impulsar su gestión ambiental.</motion.h2>
            <motion.p variants={fadeUp} className="mt-7 leading-8 text-[var(--muted)]">Déjenos su mensaje y nuestro equipo le responderá a la brevedad.</motion.p>
            <div className="mt-9 space-y-5 text-[var(--primary)]">
              {[{ icon: Phone, text: "+57 310 456 7890" }, { icon: Mail, text: "info@mavicca.com.co" }, { icon: MapPin, text: "Cra. 15 # 93A - 38, Oficina 402, Bogotá" }].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4"><span className="grid size-11 place-items-center rounded-full border border-[var(--primary-2)]"><Icon className="size-5" /></span><span>{text}</span></div>
              ))}
            </div>
          </motion.div>

          <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2rem] bg-[var(--surface)] p-6 shadow-soft md:p-9">
            <div className="grid gap-5 md:grid-cols-2">
              <input className="rounded-xl border-[var(--accent-2)] bg-white/70" placeholder="Nombre completo" />
              <input className="rounded-xl border-[var(--accent-2)] bg-white/70" placeholder="Empresa" />
              <input className="rounded-xl border-[var(--accent-2)] bg-white/70" placeholder="Correo electrónico" type="email" />
              <input className="rounded-xl border-[var(--accent-2)] bg-white/70" placeholder="Teléfono" />
            </div>
            <select className="mt-5 w-full rounded-xl border-[var(--accent-2)] bg-white/70">
              <option>Seleccione un servicio</option>
              {services.map((service) => <option key={service.title}>{service.title}</option>)}
            </select>
            <textarea className="mt-5 min-h-32 w-full rounded-xl border-[var(--accent-2)] bg-white/70" placeholder="Cuéntenos más sobre su proyecto o necesidad..." />
            <button type="button" className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-[var(--primary)] px-6 py-4 font-bold text-white transition hover:bg-[var(--primary-2)]">
              Enviar mensaje <Send className="size-5" />
            </button>
            <p className="mt-4 text-center text-sm text-[var(--muted)]">Nos comprometemos a responder en menos de 24 horas.</p>
          </motion.form>

          <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-[2rem] bg-[var(--surface)] p-3 shadow-soft">
            <div className="relative min-h-[360px] overflow-hidden rounded-[1.5rem] bg-[var(--accent-2)] leaf-grid">
              <div className="absolute inset-0 bg-white/35" />
              <MapPin className="absolute left-1/2 top-24 size-20 -translate-x-1/2 text-[var(--primary)] drop-shadow-xl" fill="currentColor" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[var(--primary)] p-6 text-center text-white">
                <h3 className="font-serif text-2xl font-bold">Nuestra oficina</h3>
                <p className="mt-3 text-white/82">Cra. 15 # 93A - 38<br />Oficina 402, Bogotá, Colombia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[var(--primary)] px-5 py-14 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_.8fr_1fr_1fr]">
          <div><Logo light /><p className="mt-7 max-w-sm leading-8 text-white/75">Acompañamos organizaciones hacia una gestión ambiental eficiente, responsable y sostenible.</p></div>
          <div><h3 className="font-bold uppercase tracking-[.18em] text-[var(--accent)]">Enlaces</h3><ul className="mt-5 space-y-3 text-white/75">{nav.map((item) => <li key={item}>• {item}</li>)}</ul></div>
          <div><h3 className="font-bold uppercase tracking-[.18em] text-[var(--accent)]">Servicios</h3><ul className="mt-5 space-y-3 text-white/75">{services.slice(0, 5).map((item) => <li key={item.title}>• {item.title}</li>)}</ul></div>
          <div><h3 className="font-bold uppercase tracking-[.18em] text-[var(--accent)]">Certificaciones</h3><div className="mt-6 flex gap-4"><div className="grid size-20 place-items-center rounded-full border border-white/60 text-center font-serif text-xl">ISO<br />9001</div><div className="grid size-20 place-items-center rounded-full border border-white/60 text-center font-serif text-xl">ISO<br />14001</div></div></div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/20 pt-6 text-sm text-white/65 md:flex-row">
          <p>© 2024 MAVICCA Consultoría Ambiental S.A.S. Todos los derechos reservados.</p>
          <p>Política de privacidad · Términos y condiciones · Política de cookies</p>
        </div>
      </footer>
    </main>
  );
}
