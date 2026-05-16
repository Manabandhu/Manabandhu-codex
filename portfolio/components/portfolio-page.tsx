'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Send,
  Sun,
  X,
} from 'lucide-react';
import {
  achievements,
  certifications,
  education,
  experiences,
  navItems,
  profile,
  projects,
  skills,
  stats,
} from '@/lib/portfolio-data';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeader({ eyebrow, title, description, inverse = false }: { eyebrow: string; title: string; description: string; inverse?: boolean }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-amber-600 dark:text-amber-300">{eyebrow}</p>
      <h2 className={`font-[var(--font-jakarta)] text-3xl font-black tracking-tight sm:text-4xl ${inverse ? 'text-white' : 'text-slate-950 dark:text-white'}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-8 ${inverse ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>{description}</p>
    </motion.div>
  );
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = stored ? stored === 'dark' : prefersDark;
    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle('dark', shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    window.localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
      className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-amber-300"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#home" className="group flex items-center gap-3" aria-label="Rajesh Koyi home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-amber-400 font-black text-white shadow-glow">
            RK
          </span>
          <span className="hidden font-[var(--font-jakarta)] text-sm font-extrabold text-slate-950 dark:text-white sm:block">
            Rajesh Koyi
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-amber-300 md:inline-flex"
          >
            Contact Me
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
          >
            <Menu size={19} />
          </button>
        </div>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            className="ml-auto flex h-full w-80 max-w-[86vw] flex-col gap-3 bg-white p-6 shadow-2xl dark:bg-slate-950"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-[var(--font-jakarta)] text-lg font-black">Navigation</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-full border p-2 dark:border-white/10">
                <X size={18} />
              </button>
            </div>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,.26),transparent_38%),radial-gradient(circle_at_85%_15%,rgba(245,158,11,.20),transparent_32%),linear-gradient(180deg,#ffffff,#f8fafc)] dark:bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,.35),transparent_38%),radial-gradient(circle_at_85%_15%,rgba(245,158,11,.18),transparent_32%),linear-gradient(180deg,#020617,#0f172a)]" />
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-[length:44px_44px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="section-container grid items-center gap-12 pb-20 lg:grid-cols-[1.08fr_.92fr] lg:pb-28">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.65 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-4 py-2 text-sm font-bold text-indigo-700 shadow-sm dark:border-indigo-400/20 dark:bg-white/10 dark:text-indigo-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to Staff/Senior Software Engineer roles
          </div>
          <h1 className="font-[var(--font-jakarta)] text-5xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-semibold leading-9 text-slate-700 dark:text-slate-200 sm:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">{profile.summary}</p>

          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-white/10"><MapPin size={16} />{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm transition hover:text-indigo-600 dark:bg-white/10 dark:hover:text-amber-300"><Mail size={16} />{profile.email}</a>
            <a href={`https://${profile.linkedIn}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm transition hover:text-indigo-600 dark:bg-white/10 dark:hover:text-amber-300"><Linkedin size={16} />{profile.linkedIn}</a>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-glow transition hover:-translate-y-1 hover:bg-indigo-700">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/Rajesh-Koyi-Resume.pdf" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:text-indigo-700 dark:border-white/10 dark:bg-slate-900 dark:text-white">
              Download Resume <ArrowDownToLine size={18} />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3.5 font-bold text-slate-700 transition hover:-translate-y-1 hover:bg-white/80 dark:text-slate-200 dark:hover:bg-white/10">
              Contact Me <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/25 to-amber-400/25 blur-2xl" />
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-600 dark:text-amber-300">Engineering profile</p>
                <h2 className="mt-2 font-[var(--font-jakarta)] text-2xl font-black">Senior Full Stack Leader</h2>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <Github size={24} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
                  <p className="font-[var(--font-jakarta)] text-3xl font-black text-indigo-600 dark:text-amber-300">{stat.value}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-slate-600 dark:text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white dark:bg-white dark:text-slate-950">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-300 dark:text-indigo-700">Core focus</p>
              <p className="mt-3 text-lg font-bold leading-8">Enterprise platforms, secure cloud systems, performance engineering, and AI-augmented delivery.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        <SectionHeader eyebrow="Technical depth" title="Skills aligned to senior engineering delivery" description="A balanced toolkit spanning modern frontend architecture, Java backend systems, cloud services, CI/CD, security, and AI-assisted engineering." />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.45, delay: index * 0.04 }} className="glass-card rounded-3xl p-6 transition hover:-translate-y-1 hover:border-indigo-200 dark:hover:border-amber-300/40">
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-amber-300"><Icon size={22} /></div>
                  <h3 className="font-[var(--font-jakarta)] text-xl font-black">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="bg-white py-20 dark:bg-slate-900/40">
      <div className="section-container">
        <SectionHeader eyebrow="Experience" title="Enterprise engineering impact timeline" description="Senior-level delivery across financial services, research, consulting, and foundational engineering environments." />
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-indigo-500 via-slate-200 to-amber-400 dark:via-white/10 md:left-1/2" />
          <div className="space-y-8">
            {experiences.map((job, index) => (
              <motion.article
                key={`${job.company}-${job.role}`}
                initial={{ opacity: 0, x: reduceMotion ? 0 : index % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                className={`relative grid gap-5 md:grid-cols-2 ${index % 2 === 0 ? '' : 'md:[&>*:first-child]:col-start-2'}`}
              >
                <div className="ml-12 md:ml-0">
                  <div className={`absolute left-0 top-8 h-8 w-8 rounded-full border-4 border-white bg-gradient-to-br ${job.accent} shadow-lg dark:border-slate-950 md:left-[calc(50%-1rem)]`} />
                  <div className="glass-card relative overflow-hidden rounded-3xl p-6">
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${job.accent}`} />
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-amber-300">{job.dates}</p>
                    <h3 className="mt-2 font-[var(--font-jakarta)] text-2xl font-black">{job.company}</h3>
                    <p className="mt-1 font-bold text-slate-600 dark:text-slate-300">{job.role}</p>
                    <ul className="mt-5 space-y-3">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-emerald-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="py-20">
      <div className="section-container">
        <SectionHeader eyebrow="Key achievements" title="Measurable improvements that matter" description="Performance, quality, security, automation, and operational results presented in ATS-friendly, outcome-led language." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div key={achievement.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.45, delay: index * 0.04 }} className="group glass-card rounded-3xl p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-100 text-amber-700 transition group-hover:scale-110 dark:bg-amber-300/10 dark:text-amber-300"><Icon size={22} /></div>
                  <span className="font-[var(--font-jakarta)] text-4xl font-black text-indigo-600 dark:text-indigo-300">{achievement.metric}</span>
                </div>
                <h3 className="font-[var(--font-jakarta)] text-xl font-black">{achievement.title}</h3>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{achievement.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 py-20 text-white">
      <div className="section-container">
        <SectionHeader inverse eyebrow="Selected projects" title="Portfolio-style examples from real resume experience" description="No fictional employers or unrelated projects—these cards translate resume experience into product, architecture, and business impact narratives." />
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: index * 0.03 }} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-indigo-950/20 transition hover:-translate-y-1 hover:border-amber-300/50">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <h3 className="font-[var(--font-jakarta)] text-2xl font-black">{project.name}</h3>
                <span className="rounded-full bg-amber-300 px-3 py-1 text-sm font-black text-slate-950">{project.metrics}</span>
              </div>
              <div className="mt-5 grid gap-4 text-sm leading-7 text-slate-300 sm:grid-cols-2">
                <p><span className="font-bold text-white">Problem:</span> {project.problem}</p>
                <p><span className="font-bold text-white">Solution:</span> {project.solution}</p>
                <p><span className="font-bold text-white">Business impact:</span> {project.impact}</p>
                <p><span className="font-bold text-white">Metrics:</span> {project.metrics}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold text-indigo-100">{item}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationAndCredentials() {
  return (
    <section id="education" className="py-20">
      <div className="section-container grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card rounded-3xl p-7">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-amber-600 dark:text-amber-300">Education</p>
          <h2 className="font-[var(--font-jakarta)] text-3xl font-black">Academic foundation</h2>
          <div className="mt-7 space-y-4">
            {education.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.degree} className="flex gap-4 rounded-3xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
                  <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-300/10 dark:text-indigo-300"><Icon size={22} /></div>
                  <div>
                    <h3 className="font-[var(--font-jakarta)] text-lg font-black">{item.degree}</h3>
                    <p className="mt-1 font-bold text-slate-600 dark:text-slate-300">{item.school}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.08 }} className="glass-card rounded-3xl p-7">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-amber-600 dark:text-amber-300">Certifications & publications</p>
          <h2 className="font-[var(--font-jakarta)] text-3xl font-black">Continuous learning</h2>
          <ul className="mt-7 space-y-4">
            {certifications.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 font-semibold leading-7 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20">
      <div className="section-container grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="rounded-[2rem] bg-gradient-to-br from-indigo-600 to-slate-950 p-8 text-white shadow-glow">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-amber-300">About Rajesh</p>
          <h2 className="mt-4 font-[var(--font-jakarta)] text-4xl font-black leading-tight">Full-stack engineer focused on resilient enterprise platforms.</h2>
          <p className="mt-5 leading-8 text-indigo-100">Based in Dallas, TX, Rajesh brings a senior engineer mindset to frontend architecture, backend services, cloud integrations, security, testing, and AI-assisted delivery.</p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.08 }} className="glass-card rounded-[2rem] p-8">
          <p className="text-lg leading-9 text-slate-700 dark:text-slate-200">{profile.summary}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {['React / Next.js platform engineering', 'Java Spring Boot enterprise APIs', 'AWS and database-backed systems', 'SSO, OAuth, and secure SDLC', 'Nx monorepo and micro-frontends', 'Claude, Copilot, and Devin AI workflows'].map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <CheckCircle2 className="h-5 w-5 flex-none text-emerald-500" />{item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-20 dark:bg-slate-900/40">
      <div className="section-container grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-amber-600 dark:text-amber-300">Contact</p>
          <h2 className="font-[var(--font-jakarta)] text-4xl font-black tracking-tight">Let&apos;s discuss senior engineering opportunities.</h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">Use the contact form UI or reach Rajesh directly by email or LinkedIn. The form is ready to wire to an email service, API route, or CRM integration.</p>
          <div className="mt-7 space-y-3">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 font-bold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-amber-300"><Mail size={19} />{profile.email}</a>
            <a href={`https://${profile.linkedIn}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-amber-300"><Linkedin size={19} />{profile.linkedIn}</a>
            <span className="flex items-center gap-3 font-bold text-slate-700 dark:text-slate-200"><MapPin size={19} />{profile.location}</span>
          </div>
        </motion.div>

        <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.08 }} className="glass-card rounded-[2rem] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Name</span>
              <input placeholder="Your name" className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-slate-950" />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Email</span>
              <input type="email" placeholder="you@example.com" className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-slate-950" />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Message</span>
            <textarea rows={6} placeholder="Tell me about the role, team, or platform challenge..." className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-slate-950" />
          </label>
          <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-glow transition hover:-translate-y-1 hover:bg-indigo-700 sm:w-auto">
            Send Message <Send size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 dark:border-white/10 dark:bg-slate-950">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-sm font-semibold text-slate-500 dark:text-slate-400 sm:flex-row">
        <p>© {year} Rajesh Koyi. Senior Software Engineer portfolio.</p>
        <div className="flex gap-4">
          <a href={`mailto:${profile.email}`} className="transition hover:text-indigo-600 dark:hover:text-amber-300">Email</a>
          <a href={`https://${profile.linkedIn}`} target="_blank" rel="noreferrer" className="transition hover:text-indigo-600 dark:hover:text-amber-300">LinkedIn</a>
          <a href="#home" className="transition hover:text-indigo-600 dark:hover:text-amber-300">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ExperienceTimeline />
      <Achievements />
      <Projects />
      <EducationAndCredentials />
      <Contact />
      <Footer />
    </main>
  );
}
