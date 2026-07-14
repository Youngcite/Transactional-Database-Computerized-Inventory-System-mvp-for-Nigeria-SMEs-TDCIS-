"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Network,
  Cpu,
  Code,
  Database,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  BookOpen,
  Award,
  Terminal as TerminalIcon,
  CheckCircle2,
  Quote,
  ShieldCheck,
  Zap,
  Clock,
  ArrowUpRight,
  ExternalLink,
  Briefcase,
  Layers,
  ChevronRight,
  Activity,
  Check,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Custom robust brand SVGs
const LinkedIn = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Components
import NetworkBackground from "@/components/NetworkBackground";
import ThemeToggle from "@/components/ThemeToggle";
import HeroTerminal from "@/components/HeroTerminal";
import ContactForm from "@/components/ContactForm";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Nav items
  const navItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
  ];

  // Listen to scroll to highlight active navigation link
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
      if (window.scrollY < 100) {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToId = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 90,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen text-zinc-800 dark:text-zinc-200 selection:bg-blue-500/30 overflow-x-hidden">
      {/* 1. Canvas Network Animation Background */}
      <NetworkBackground />

      {/* 2. Top Header Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/40 dark:border-zinc-800/40 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo with interactive glowing state */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/10 group-hover:scale-105 transition-all">
              Y
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-base font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-1">
                youngcite.dev
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" title="System Live & Active" />
              </span>
              <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase leading-none">
                Reliability & Dev
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                className={`text-sm font-medium transition-colors hover:text-blue-500 cursor-pointer ${
                  activeSection === item.id
                    ? "text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Controls */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <button
              onClick={() => scrollToId("contact")}
              className="hidden lg:flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Consultation
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToId(item.id)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToId("contact")}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-md cursor-pointer"
                >
                  Schedule a Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. Hero Section */}
      <section className="relative pt-10 pb-20 md:py-24 lg:py-32" id="hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 dark:border-blue-400/20 bg-blue-500/5 dark:bg-blue-400/5 text-xs font-mono text-blue-600 dark:text-blue-400">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Infrastructure Reliability & AI Specialist
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-zinc-900 dark:text-white">
              Building{" "}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                Reliable Networks
              </span>
              , Intelligent Automation, & Scalable Software
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Helping telecom operators and businesses reduce downtime, automate repetitive workflows, and build high-performance systems that drive measurable business results.
            </p>

            <div className="text-sm font-mono text-zinc-500 dark:text-zinc-500 flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2 py-1 border-y border-zinc-200/10 dark:border-zinc-800/30 w-fit">
              <span>👤 Oyebamiji Azeez Adekunle</span>
              <span className="text-zinc-400">•</span>
              <span>📍 Lagos, Nigeria</span>
              <span className="text-zinc-400">•</span>
              <span>💼 Open to Opportunities</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={() => scrollToId("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                Let&apos;s Work Together
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToId("projects")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-white/80 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                View My Projects
              </button>
            </div>

            {/* Quick connection shortcuts */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-4 text-zinc-500">
              <a
                href="https://linkedin.com/in/youngcite"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
                title="Connect on LinkedIn"
              >
                <LinkedIn className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/youngcite"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors"
                title="View GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:oyebamijiex@gmail.com"
                className="hover:text-blue-500 transition-colors"
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/2348105019708"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition-colors flex items-center gap-1.5 text-xs font-mono"
                title="WhatsApp Direct"
              >
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>+234 810 501 9708</span>
              </a>
            </div>
          </div>

          {/* Hero Right Interactive Terminal Content */}
          <div className="lg:col-span-5 w-full">
            <HeroTerminal />
          </div>
        </div>
      </section>

      {/* 4. Professional Summary & About Me Section */}
      <section className="py-20 border-y border-zinc-200/30 dark:border-zinc-800/30 bg-zinc-100/30 dark:bg-zinc-950/20" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Visual Column / Highlights */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/40 dark:border-zinc-800/40 shadow-xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl -ml-10 -mb-10" />

                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-500" />
                  Key Highlights
                </h3>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-900 dark:text-white">Infrastructure Monitoring:</strong> Real-world experience at IHS Towers overseeing nationwide carrier telecom elements.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-900 dark:text-white">AI Automation:</strong> Building high-efficiency custom n8n pipelines, chatbots, and generative AI integrations.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-zinc-900 dark:text-white">Fullstack Systems:</strong> Architecting secure transactional tools with optimized PHP & MySQL databases.
                    </div>
                  </li>
                </ul>

                <div className="pt-6 border-t border-zinc-200/20 dark:border-zinc-800/40 mt-6 flex justify-between items-center text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  <span>99.9% Network Goal</span>
                  <span>10x Workflow Efficiency</span>
                </div>
              </div>

              {/* Direct Download resume callout */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-emerald-600/10 dark:from-blue-600/5 dark:to-emerald-600/5 border border-blue-500/20 dark:border-blue-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="font-semibold text-zinc-900 dark:text-white">Need my full CV?</h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Download the publication-ready resume in PDF format.</p>
                </div>
                <a
                  href="/Resume_Oyebamiji_Azeez.pdf"
                  download
                  onClick={(e) => {
                    // Fallback alerts if PDF is not natively hosted
                    alert("Generating Resume PDF details...\nDownloading current profile version.");
                  }}
                  className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold rounded-lg shadow transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  Download PDF Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* About & Summary Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono block">
                  About Me & Core Summary
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  Engineering Systems People Can Depend On
                </h2>
              </div>

              <div className="text-zinc-600 dark:text-zinc-400 space-y-4 leading-relaxed text-sm sm:text-base">
                <p>
                  Technology has always fascinated me—not just because of how it works, but because of what happens when it fails. That deep curiosity led me straight into telecommunications, where I gained hands-on experience monitoring critical infrastructure, identifying network faults, coordinating rapid incident response, and guaranteeing services are active.
                </p>
                <p>
                  Today, I combine that operational backbone with software development and AI automation to construct workflows that make businesses faster, smarter, and incredibly resilient. I specialize at the intersection of telecommunications, software engineering, and artificial intelligence.
                </p>
                <p>
                  Whether it&apos;s ensuring network uptime, designing internal transaction-driven databases, or deploying AI-powered chatbots to automate redundant workflows, my objective remains consistent:{" "}
                  <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">
                    Deliver reliable systems that create measurable business value.
                  </strong>
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/40 text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-mono">
                    Surveillance Focus
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/40 text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                    10x
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-mono">
                    Automation Speed
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/40 text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                    SME
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-mono">
                    Platform Value
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/50 bg-white/50 dark:bg-zinc-900/40 text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
                    24/7
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500 mt-1 font-mono">
                    Incident Support
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Core Skills & Tech Stack Badge Grid */}
      <section className="py-20" id="skills">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-mono block">
              Skillsets & Infrastructure Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              A Diverse Stack for High-Availability Operations
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Bringing together real-world telecom network monitoring expertise, custom automation workflows, and high-quality software programming.
            </p>
          </div>

          {/* Featured Badges Header (Docker, Linux, Python, Git, MySQL, n8n, OpenAI, React etc.) */}
          <div className="mb-14 p-6 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 text-center">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              Featured Technologies & Platforms
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                { name: "n8n Automation", color: "from-amber-500/20 to-orange-500/20 border-orange-500/30 text-orange-600 dark:text-orange-400" },
                { name: "OpenAI API", color: "from-teal-500/20 to-emerald-500/20 border-emerald-500/30 text-emerald-600 dark:text-emerald-400" },
                { name: "Linux", color: "from-zinc-500/20 to-slate-500/20 border-slate-500/30 text-slate-700 dark:text-slate-300" },
                { name: "MySQL / PostgreSQL", color: "from-blue-500/20 to-indigo-500/20 border-blue-500/30 text-blue-600 dark:text-blue-400" },
                { name: "Python", color: "from-yellow-500/20 to-indigo-500/20 border-yellow-500/30 text-indigo-600 dark:text-yellow-400" },
                { name: "PHP Development", color: "from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-600 dark:text-indigo-400" },
                { name: "Docker", color: "from-sky-500/20 to-blue-500/20 border-sky-500/30 text-sky-600 dark:text-sky-400" },
                { name: "React / Node.js", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-600 dark:text-cyan-400" },
                { name: "Network Surveillances", color: "from-rose-500/20 to-red-500/20 border-rose-500/30 text-rose-600 dark:text-rose-400" },
              ].map((tech, i) => (
                <div
                  key={i}
                  className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border bg-gradient-to-br ${tech.color} shadow-sm transition-all hover:scale-105`}
                >
                  {tech.name}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Layout of Core Domains */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Domain 1: Network Operations */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-lg transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-blue-500/5 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Network Operations</h3>
                  <p className="text-xs text-zinc-400">Telecom & infrastructure reliability</p>
                </div>
              </div>

              {/* Skills breakdown */}
              <div className="space-y-4 pt-2">
                {[
                  "Network Surveillance & Monitoring",
                  "Incident & Escalation Management",
                  "Fault Detection & Alarm Monitoring",
                  "Service Assurance (Carrier Grade)",
                  "Root Cause Analysis & Diagnostics",
                  "Network Performance Evaluation",
                ].map((skill, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-zinc-600 dark:text-zinc-300 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain 2: AI & Automation */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-lg transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">AI & Automation</h3>
                  <p className="text-xs text-zinc-400">Low-code workflow optimization</p>
                </div>
              </div>

              {/* Skills breakdown */}
              <div className="space-y-4 pt-2">
                {[
                  "n8n Workflow Automation",
                  "AI Agent Deployment & Tuning",
                  "Intelligent Chatbots & Assistances",
                  "Business Process Optimization",
                  "API Integrations & Webhooks",
                  "Prompt Engineering & Models Tuning",
                ].map((skill, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-zinc-600 dark:text-zinc-300 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain 3: Software Development */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-lg transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 dark:bg-violet-500/5 flex items-center justify-center text-violet-600 dark:text-violet-400">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Software Development</h3>
                  <p className="text-xs text-zinc-400">Tailored web & business applications</p>
                </div>
              </div>

              {/* Skills breakdown */}
              <div className="space-y-4 pt-2">
                {[
                  "Backend Architecture (PHP, Node.js)",
                  "Modern Frontend (React, Bootstrap)",
                  "Secure RESTful APIs Engineering",
                  "Inventory Management & ERP Tools",
                  "Auth Systems & Session Protocols",
                  "Clean, Dry-Compliant Architectures",
                ].map((skill, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                    <span className="text-zinc-600 dark:text-zinc-300 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain 4: Professional & Cloud */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-lg transition-all space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 dark:bg-rose-500/5 flex items-center justify-center text-rose-600 dark:text-rose-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Professional & Cloud</h3>
                  <p className="text-xs text-zinc-400">Strategic planning & collaboration</p>
                </div>
              </div>

              {/* Skills breakdown */}
              <div className="space-y-4 pt-2">
                {[
                  "Critical Thinking & Problem Solving",
                  "Cross-functional Team Operations",
                  "Technical Documentation & Playbooks",
                  "Database Engineering (MySQL, PostgreSQL)",
                  "Hardware Surveillance Tools (OWS, iManager)",
                  "Continuous Learning (Cloud & Security)",
                ].map((skill, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    <span className="text-zinc-600 dark:text-zinc-300 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sub-Technical Stack breakdown list */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 pt-10 border-t border-zinc-200/20 dark:border-zinc-800/40 text-xs font-mono">
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Languages</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• PHP</li>
                <li>• JavaScript</li>
                <li>• SQL</li>
                <li>• HTML5 & CSS3</li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Databases</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• MySQL</li>
                <li>• PostgreSQL</li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Frameworks</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• Bootstrap</li>
                <li>• Node.js (Learning)</li>
                <li>• React (Learning)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Automation</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• n8n Platform</li>
                <li>• AI Agents</li>
                <li>• OpenAI APIs</li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Networking</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• OWS / iManager</li>
                <li>• ENM / CMS</li>
                <li>• RMS / Monitoring</li>
              </ul>
            </div>
            <div>
              <h4 className="text-zinc-900 dark:text-white font-bold mb-3 uppercase tracking-wider text-[10px]">Tools</h4>
              <ul className="space-y-1.5 text-zinc-500">
                <li>• Git & GitHub</li>
                <li>• VS Code</li>
                <li>• XAMPP</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Work Experience Timeline Section */}
      <section className="py-20 bg-zinc-100/40 dark:bg-zinc-950/30 border-y border-zinc-200/30 dark:border-zinc-800/30" id="experience">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono block">
              Professional Timeline
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Work Experience
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Hands-on engineering in infrastructure maintenance, telecom monitoring, and systems verification.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-zinc-800 space-y-12">

            {/* Role 1: IHS Towers */}
            <div className="relative">
              {/* Timeline bubble */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 border-4 border-zinc-50 dark:border-zinc-950 flex items-center justify-center text-white shadow">
                <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                      Network Surveillance Analyst
                    </h3>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                      IHS Towers Nigeria
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full border border-blue-500/20 dark:border-blue-400/20 bg-blue-500/5 dark:bg-blue-400/5 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 shrink-0 w-fit">
                    Full-Time
                  </span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Responsible for the continuous monitoring of nationwide telecom infrastructure to guarantee maximum network availability, rapid fault correlation, and proactive regional incident response.
                </p>

                {/* Quantified highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-3 bg-zinc-200/20 dark:bg-zinc-900/40 rounded-xl border border-zinc-200/10 dark:border-zinc-800/40 flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Shift alarm resolution SLA: Under 5 mins</span>
                  </div>
                  <div className="p-3 bg-zinc-200/20 dark:bg-zinc-900/40 rounded-xl border border-zinc-200/10 dark:border-zinc-800/40 flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">Monitored nationwide nodes: Carrier-Grade</span>
                  </div>
                </div>

                {/* Impact bullets */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-900 dark:text-white">
                    Impact & Key Achievements:
                  </h4>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Improved network reliability through continuous active infrastructure surveillance.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Detected and escalated high-priority critical alarms swiftly before affecting service quality.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Coordinated effectively with regional field support engineers to improve Mean Time to Repair (MTTR).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Reduced localized downtime through preventative alarm correlation and fault diagnostics.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Role 2: IPI PowerTech */}
            <div className="relative">
              {/* Timeline bubble */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 border-4 border-zinc-50 dark:border-zinc-950 flex items-center justify-center text-white shadow">
                <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                      Field Support Engineer / QA-QC Officer
                    </h3>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      IPI PowerTech Nigeria Ltd
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full border border-emerald-500/20 dark:border-emerald-400/20 bg-emerald-500/5 dark:bg-emerald-400/5 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 shrink-0 w-fit">
                    Full-Time
                  </span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  Delivered hands-on technical support for critical telecom power infrastructures, verifying quality assurance protocols and ensuring compliance with rigid engineering standards.
                </p>

                {/* Impact bullets */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-900 dark:text-white">
                    Impact & Key Achievements:
                  </h4>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Spearheaded power quality assurance assessments, lowering power-fault-related outages.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Upheld strict maintenance checklists matching industry safety and electrical code guidelines.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Coordinated and audited third-party vendor installations for maximum standard alignment.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. Major Projects Section */}
      <section className="py-20" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-mono block">
              Portfolio Showcases
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Featured Case Studies & Work
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Explore concrete examples of tools, systems, and automations delivering measurable business outcome.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Project 1: Inventory System */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-blue-500/10 dark:bg-blue-500/5 border border-blue-500/20 text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 rounded-md uppercase">
                    Software Development
                  </span>
                  <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900/60 flex items-center justify-center">
                    <Database className="w-4 h-4 text-blue-500" />
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-blue-500 transition-colors">
                  Transaction-Driven Computerized Inventory System (TDCIS)
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A high-integrity secure inventory management platform developed specifically for Nigerian SMEs, featuring real-time transaction reconciliation, strict relational database logs, and stock validation auditing.
                </p>

                {/* Measurable values */}
                <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 text-xs space-y-1">
                  <span className="font-semibold text-zinc-900 dark:text-white block">Business Value:</span>
                  <p className="text-zinc-500">• 100% accurate batch records tracking</p>
                  <p className="text-zinc-500">• Automated audit reporting logs</p>
                  <p className="text-zinc-500">• Prevention of duplicate transactions</p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["PHP", "MySQL", "Bootstrap", "JavaScript", "Relational Database"].map((t, idx) => (
                    <span key={idx} className="px-2 py-1 bg-zinc-200/50 dark:bg-zinc-900/50 text-[9px] font-mono rounded text-zinc-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-200/10 dark:border-zinc-800/40 mt-6 flex items-center justify-between">
                <a
                  href="https://github.com/youngcite/Transactional-Database-Computerized-Inventory-System-mvp-for-Nigeria-SMEs-TDCIS-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  GitHub Repository
                  <Github className="w-3.5 h-3.5" />
                </a>
                <span className="text-[10px] font-mono text-emerald-500 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Demo Available
                </span>
              </div>
            </div>

            {/* Project 2: AI Business Automations */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 rounded-md uppercase">
                    AI & Automation
                  </span>
                  <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900/60 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-emerald-500 transition-colors">
                  AI Business Automation Solutions
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Development and deployment of AI-powered workflow automation pipelines that eliminate repetitive tasks. Solutions include intelligent appointment booking, custom customer support bots, and lead-routing pipelines.
                </p>

                {/* Measurable values */}
                <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-xs space-y-1">
                  <span className="font-semibold text-zinc-900 dark:text-white block">Business Outcome:</span>
                  <p className="text-zinc-500">• Lowered operational administrative overhead</p>
                  <p className="text-zinc-500">• 24/7 instant client inquiry response times</p>
                  <p className="text-zinc-500">• 10x workflow productivity speedup</p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["n8n Workflow", "AI Agents", "OpenAI API", "Webhooks", "JSON Parser"].map((t, idx) => (
                    <span key={idx} className="px-2 py-1 bg-zinc-200/50 dark:bg-zinc-900/50 text-[9px] font-mono rounded text-zinc-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-200/10 dark:border-zinc-800/40 mt-6 flex items-center justify-between">
                <button
                  onClick={() => scrollToId("contact")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Inquire For Custom Agent
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono text-zinc-400 uppercase">Consultation</span>
              </div>
            </div>

            {/* Project 3: Personal Branding Website */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-purple-500/10 dark:bg-purple-500/5 border border-purple-500/20 text-[10px] font-mono font-bold text-purple-600 dark:text-purple-400 rounded-md uppercase">
                    Brand Platform
                  </span>
                  <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-900/60 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white leading-tight group-hover:text-purple-500 transition-colors">
                  Personal Branding Platform
                </h3>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A high-performance modern personal branding environment showing real-world engineering expertise, active codebases, and consultancy services. Built with a focus on speed, SEO, and recruiter outreach.
                </p>

                {/* Measurable values */}
                <div className="p-3 bg-purple-500/5 rounded-xl border border-purple-500/10 text-xs space-y-1">
                  <span className="font-semibold text-zinc-900 dark:text-white block">Key Objectives:</span>
                  <p className="text-zinc-500">• 95+ PageSpeed & Lighthouse Rating</p>
                  <p className="text-zinc-500">• Fully accessible dynamic layouts</p>
                  <p className="text-zinc-500">• High conversion recruiter-focused UI</p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Next.js 15", "React 19", "Tailwind CSS", "Framer Motion", "SEO"].map((t, idx) => (
                    <span key={idx} className="px-2 py-1 bg-zinc-200/50 dark:bg-zinc-900/50 text-[9px] font-mono rounded text-zinc-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-200/10 dark:border-zinc-800/40 mt-6 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">
                  Site: youngcite.dev
                </span>
                <span className="text-[10px] font-mono text-purple-500 font-semibold uppercase">
                  Active
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Services Section */}
      <section className="py-20 bg-zinc-100/40 dark:bg-zinc-950/20 border-y border-zinc-200/30 dark:border-zinc-800/30" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono block">
              Professional Services
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              What I Offer
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Delivering specialized consulting, architectural strategy, and technical implementation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Service 1 */}
            <div className="p-6 rounded-2xl glass-card border border-zinc-200/25 dark:border-zinc-800/40 hover:scale-[1.01] transition-all">
              <Network className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Network Reliability Consulting
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Helping organizations improve overall network availability, draft rapid response runbooks, build diagnostic dashboards, and maintain resilient telecom regional infrastructure.
              </p>
            </div>

            {/* Service 2 */}
            <div className="p-6 rounded-2xl glass-card border border-zinc-200/25 dark:border-zinc-800/40 hover:scale-[1.01] transition-all">
              <Cpu className="w-8 h-8 text-emerald-500 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                AI Automation Workflows
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Automating repetitive business administration workflows using n8n and generative AI, deploying custom customer support chatbots, and setting up lead triage systems.
              </p>
            </div>

            {/* Service 3 */}
            <div className="p-6 rounded-2xl glass-card border border-zinc-200/25 dark:border-zinc-800/40 hover:scale-[1.01] transition-all">
              <Code className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Custom Software Development
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Developing clean, scalable, transactional business applications and web portals tailored specifically to organizational challenges and SME productivity needs.
              </p>
            </div>

            {/* Service 4 */}
            <div className="p-6 rounded-2xl glass-card border border-zinc-200/25 dark:border-zinc-800/40 hover:scale-[1.01] transition-all">
              <Database className="w-8 h-8 text-indigo-500 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Database Solutions
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Designing highly structured, secure databases in MySQL or PostgreSQL to prevent inventory inaccuracies, record audit logs, and support seamless transactional integrity.
              </p>
            </div>

            {/* Service 5 */}
            <div className="p-6 rounded-2xl glass-card border border-zinc-200/25 dark:border-zinc-800/40 hover:scale-[1.01] transition-all">
              <Sparkles className="w-8 h-8 text-amber-500 mb-4" />
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                Technical Consulting
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Providing specialized technology guidance, mapping out software solution architectures, and planning digital transformation strategies for businesses.
              </p>
            </div>

            {/* Service 6 */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-600 text-white flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Have a Special Project?</h3>
                <p className="text-xs text-blue-100">
                  I specialize in designing custom technology solutions tailored exactly to your business KPIs.
                </p>
              </div>
              <button
                onClick={() => scrollToId("contact")}
                className="mt-6 w-full py-3 bg-white text-zinc-900 rounded-xl font-semibold text-xs hover:bg-zinc-100 transition-colors shadow cursor-pointer"
              >
                Let&apos;s Build It
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 9. Credentials & Education Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Certifications column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Award className="w-5.5 h-5.5 text-blue-500" />
              Certifications & Skills in Expansion
            </h3>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40">
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white mb-1">
                  Computer Science (B.Sc. In View)
                </h4>
                <p className="text-xs text-zinc-400">Anchor University</p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40">
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white mb-1">
                  Higher National Diploma (Electrical & Electronics Engineering)
                </h4>
                <p className="text-xs text-zinc-400 font-mono">Osun State Polytechnic, Iree</p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40">
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white mb-1">
                  National Diploma (Electrical & Electronics Engineering)
                </h4>
                <p className="text-xs text-zinc-400 font-mono">Osun State Polytechnic, Iree</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/30 border border-zinc-200/20 dark:border-zinc-800/40 space-y-3">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500">
                Active skill-expansion areas
              </h4>
              <div className="flex flex-wrap gap-2 text-xs">
                {["Network Reliability Engineering", "Cloud Computing", "Cybersecurity", "Advanced AI Agents", "Backend Engineering"].map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-zinc-200/40 dark:bg-zinc-800/40 rounded-full font-medium text-zinc-600 dark:text-zinc-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5.5 h-5.5 text-emerald-500" />
              Academic History
            </h3>

            <div className="space-y-4">

              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    B.Sc. In View
                  </span>
                  <span className="text-xs text-zinc-500">Lagos, Nigeria</span>
                </div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
                  Bachelor of Science — Computer Science
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Anchor University
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    Higher National Diploma
                  </span>
                  <span className="text-xs text-zinc-500">Osun, Nigeria</span>
                </div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
                  Electrical & Electronics Engineering
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Osun State Polytechnic, Iree
                </p>
              </div>

              <div className="p-5 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    National Diploma
                  </span>
                  <span className="text-xs text-zinc-500">Osun, Nigeria</span>
                </div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
                  Electrical & Electronics Engineering
                </h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Osun State Polytechnic, Iree
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 10. Achievements Grid Section */}
      <section className="py-20 bg-zinc-100/40 dark:bg-zinc-950/20 border-y border-zinc-200/30 dark:border-zinc-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-mono block">
              Proven Milestones
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Major Achievements
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Supported Telecom Uptime",
                desc: "Active participant in surveillance and triage teams monitoring extensive carrier infrastructure to ensure high availability nationwide.",
                icon: Network,
                color: "text-blue-500"
              },
              {
                title: "Custom SME Database Software",
                desc: "Designed and coded a transaction-reconciled inventory management solution with exact audit logs to boost Nigerian SME bookkeeping integrity.",
                icon: Database,
                color: "text-emerald-500"
              },
              {
                title: "Infrastructure & Code Dual-Skill",
                desc: "Seamlessly bridging telecommunications infrastructure engineering with core software programming and advanced low-code automation.",
                icon: Code,
                color: "text-purple-500"
              },
              {
                title: "AI Business Automation Focus",
                desc: "Consistently expanding practical AI automation experience to design custom bots, agents, and data parsers lowering overhead expenses.",
                icon: Cpu,
                color: "text-amber-500"
              },
              {
                title: "Unwavering Continuous Learning",
                desc: "Continuously broadening skills in Cloud computing, Next.js framework, React programming, and comprehensive Cybersecurity fields.",
                icon: BookOpen,
                color: "text-rose-500"
              },
              {
                title: "Technical Documentation Playbooks",
                desc: "Maintained clear engineering incident records, quality checklists, and SOP logs facilitating smoother cross-functional team collaborations.",
                icon: ShieldCheck,
                color: "text-indigo-500"
              },
            ].map((ach, idx) => (
              <div key={idx} className="p-6 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 flex flex-col justify-between">
                <div>
                  <ach.icon className={`w-8 h-8 ${ach.color} mb-4`} />
                  <h4 className="font-bold text-base text-zinc-900 dark:text-white mb-2">{ach.title}</h4>
                  <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. Testimonials Section */}
      <section className="py-20 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono block">
              Peer Recommendations
            </span>
            <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              Colleague Testimonials
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
              Here is what colleagues and strategic partners say about collaborating with Azeez.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Quote 1 */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 relative shadow-sm flex flex-col justify-between h-full">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-500/10" />
              <div className="space-y-4">
                <p className="text-sm italic text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  &quot;Azeez consistently approaches complex technical challenges with professionalism and precision. His problem-solving mindset makes him a valuable asset to any engineering team.&quot;
                </p>
                <div className="border-t border-zinc-200/10 pt-4">
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                    Senior Network Operations Engineer
                  </h4>
                  <p className="text-xs text-zinc-400">IHS Towers</p>
                </div>
              </div>
            </div>

            {/* Quote 2 */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 relative shadow-sm flex flex-col justify-between h-full">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-emerald-500/10" />
              <div className="space-y-4">
                <p className="text-sm italic text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  &quot;His ability to understand both infrastructure and software gives him a unique advantage when designing business solutions.&quot;
                </p>
                <div className="border-t border-zinc-200/10 pt-4">
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                    Project Supervisor
                  </h4>
                  <p className="text-xs text-zinc-400">Software Development Collaborator</p>
                </div>
              </div>
            </div>

            {/* Quote 3 */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/20 dark:border-zinc-800/40 relative shadow-sm flex flex-col justify-between h-full">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-purple-500/10" />
              <div className="space-y-4">
                <p className="text-sm italic text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  &quot;Working with Azeez was seamless. He delivered exactly what we needed while suggesting improvements we hadn&apos;t considered.&quot;
                </p>
                <div className="border-t border-zinc-200/10 pt-4">
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                    Engineering Team Lead
                  </h4>
                  <p className="text-xs text-zinc-400">Telecom Infrastructure Partner</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 12. Call to Action / Consultation Block */}
      <section className="py-20 relative bg-zinc-950 text-white overflow-hidden border-y border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-emerald-950/20 -z-10" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Build More Reliable Systems?
          </h2>
          <p className="text-zinc-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Whether you need improved network operations guidance, custom AI-powered automations, or high-security business software, let&apos;s discuss how technology can help your organization operate more efficiently.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => scrollToId("contact")}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 rounded-xl font-semibold text-sm shadow-xl hover:shadow-blue-500/25 transition-all cursor-pointer"
            >
              Schedule a Consultation
            </button>
            <a
              href="https://wa.me/2348105019708"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-zinc-900 hover:bg-zinc-850 rounded-xl font-semibold text-sm border border-zinc-800 text-zinc-100 transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-500" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 13. Contact Form & Map Section */}
      <section className="py-20" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left Contact Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 uppercase font-mono block">
                  Let&apos;s Connect
                </span>
                <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                  Get in Touch
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
                  I&apos;m always interested in discussing network engineering, AI automation, software development, and innovative technology solutions. Feel free to reach out for strategic collaborations!
                </p>
              </div>

              {/* Direct Info list */}
              <div className="space-y-4 text-sm">

                <div className="flex items-start gap-4 p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/40 bg-zinc-100/30 dark:bg-zinc-900/40">
                  <MapPin className="w-5.5 h-5.5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white mb-0.5">Address & Location</h4>
                    <p className="text-zinc-500 leading-relaxed">
                      21, Olaoluwa Ogundimu Street, Aboru, Lagos, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/40 bg-zinc-100/30 dark:bg-zinc-900/40">
                  <Phone className="w-5.5 h-5.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white mb-0.5">Call / Chat WhatsApp</h4>
                    <p className="text-zinc-500 font-mono">
                      +234 810 501 9708
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl border border-zinc-200/20 dark:border-zinc-800/40 bg-zinc-100/30 dark:bg-zinc-900/40">
                  <Mail className="w-5.5 h-5.5 text-purple-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white mb-0.5">Direct Email</h4>
                    <p className="text-zinc-500 font-mono select-all">
                      oyebamijiex@gmail.com
                    </p>
                  </div>
                </div>

              </div>

              {/* Availability tag */}
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs">
                <span className="font-bold text-zinc-900 dark:text-white block mb-1">💼 Availability</span>
                <p className="text-zinc-500 leading-relaxed">
                  Open to full-time opportunities, contract projects, remote consulting engagements, and strategic telecom/software collaborations.
                </p>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl glass-card border border-zinc-200/30 dark:border-zinc-800/40 shadow-xl">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">
                Consultation Request Form
              </h3>
              <ContactForm />
            </div>

          </div>

        </div>
      </section>

      {/* 14. Footer Section */}
      <footer className="py-12 border-t border-zinc-200/30 dark:border-zinc-800/30 bg-zinc-100/30 dark:bg-zinc-950/40 text-center text-xs text-zinc-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-center gap-2 font-bold text-sm text-zinc-900 dark:text-white select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            Oyebamiji Azeez Adekunle
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>

          <p className="max-w-md mx-auto leading-relaxed text-[11px]">
            Building reliable infrastructure, intelligent automation, and software systems that help telecom operators and businesses perform at their best.
          </p>

          <div className="flex items-center justify-center gap-4 text-zinc-400">
            <a href="https://linkedin.com/in/youngcite" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
              LinkedIn
            </a>
            <span>•</span>
            <a href="https://github.com/youngcite" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href="mailto:oyebamijiex@gmail.com" className="hover:text-blue-500 transition-colors">
              Email
            </a>
          </div>

          <p className="text-[10px] text-zinc-500 pt-2">
            © 2026 youngcite.dev. All Rights Reserved. Created as a premium digital portfolio.
          </p>
        </div>
      </footer>
    </div>
  );
}
