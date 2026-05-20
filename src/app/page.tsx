"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, FileDown, Rocket, GraduationCap, Sparkles, ClipboardList } from "lucide-react";

const skills: string[] = [
  "Python", "Java", "Go", "JavaScript", "TypeScript", "Next.js", "React",
  "TailwindCSS", "SQL", "Docker", "Git", "Machine Learning", "Reinforcement Learning"
];

const nowBadges = [
  { label: "Thesis: Multi‑Agent RL (MAPPO/MADDPG)", icon: GraduationCap },
  { label: "BenchMARL • PettingZoo • VMAS", icon: Sparkles },
  { label: "Open to roles in Veneto", icon: MapPin },
];

const projects = [
  {
    title: "OffWeb Platform",
    description: "Modern web platform built with Next.js and TailwindCSS",
    stack: ["Next.js", "TailwindCSS", "TypeScript"],
    demo: "https://offweb.eu",
    repo: "https://github.com/DixieIT/offweb"
  },
  {
    title: "Trading Data Manager",
    description: "Python application with Notion API and Google Calendar integration",
    stack: ["Python", "Notion API", "Google Calendar"],
    repo: "https://github.com/DixieIT/trading-manager"
  },
  {
    title: "Word Automata Builder",
    description: "JavaFX application for finite-state machine visualization",
    stack: ["Java", "JavaFX", "Graph Theory"],
    repo: "https://github.com/DixieIT/word-automata"
  },
  {
    title: "BenchMARL Analysis",
    description: "Analysis and visualization of multi-agent RL algorithms using BenchMARL",
    stack: ["Python", "BenchMARL", "WandB"],
    repo: "https://github.com/DixieIT/Final_AI_Stage_GABRIELE_MASIERO_VR474762.git"
  }

];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* --- Hero --- */}
      <section className="min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center py-10 sm:py-0">
        <motion.div
          className="text-center max-w-5xl mx-auto px-4 sm:px-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col items-center gap-5 sm:gap-6 mb-6">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden ring-2 ring-cyan-500/30">
              {/* Replace /me.jpg with your actual avatar */}
              <Image src="/me.PNG" alt="Gabriele Masiero headshot" fill className="object-cover" />
            </div>
            <div className="text-sm text-gray-400 flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Veneto, Italy
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Gabriele </span>
            Masiero
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-2">Final‑year Computer Science Student</p>
          <p className="text-base sm:text-lg bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-semibold mb-8">
            Software & AI Engineer • Multi‑Agent RL
          </p>

          {/* Quick "Now" badges for personality */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {nowBadges.map(({ label, icon: Icon }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs sm:text-sm text-cyan-300">
                <Icon className="h-4 w-4" /> {label}
              </span>
            ))}
          </div>

          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 px-1">
            I build pragmatic software and love turning research into impact. Currently finishing my thesis in
            <span className="text-cyan-400"> Multi‑Agent Reinforcement Learning</span> and actively looking for roles in Veneto.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/resume.pdf"
              className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition inline-flex items-center justify-center gap-2"
              prefetch={false}
              download
            >
              <FileDown className="h-5 w-5" /> Download Resume
            </Link>
            <Link
              href="#projects"
              className="w-full sm:w-auto border border-cyan-500 text-cyan-500 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-cyan-500 hover:text-black transition"
            >
              View Projects
            </Link>
            <Link
              href="mailto:gabriele.masiero2002@gmail.com"
              className="w-full sm:w-auto border border-gray-600 px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-gray-600 transition inline-flex items-center justify-center gap-2"
            >
              <Mail className="h-5 w-5" /> Contact Me
            </Link>
          </div>

          {/* Secondary links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base text-gray-400">
            <Link href="https://dixieoff.me" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition inline-flex items-center gap-2">
              <Rocket className="h-4 w-4" /> Portfolio • dixieoff.me
            </Link>
            <span className="hidden sm:inline text-gray-700">•</span>
            <Link href="https://github.com/DixieIT" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition inline-flex items-center gap-2">
              <Github className="h-4 w-4" /> GitHub
            </Link>
            <span className="hidden sm:inline text-gray-700">•</span>
            <Link href="https://www.linkedin.com/in/gabriele-masiero-24a7822a3" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition inline-flex items-center gap-2">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </Link>
            <span className="hidden sm:inline text-gray-700">•</span>
            <Link href="/todays-dev-checklist" className="hover:text-cyan-400 transition inline-flex items-center gap-2">
              <ClipboardList className="h-4 w-4" /> Dev Checklist
            </Link>
          </div>
        </motion.div>
      </section>

      {/* --- About / Personal pitch --- */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            <div className="md:col-span-2 text-base sm:text-lg text-gray-300 leading-relaxed">
              <p className="mb-4">
                I’m a builder at heart. From web platforms to research tooling, I value clean code, fast feedback loops,
                and delivering things people actually use. Recently I’ve worked with <span className="text-cyan-300">BenchMARL</span>,
                <span className="text-cyan-300"> PettingZoo</span>, and <span className="text-cyan-300">VMAS</span> while exploring algorithms like
                MAPPO, MADDPG, and MASAC.
              </p>
              <p>
                My next step: contribute to a product team where I can own features end‑to‑end, keep learning, and
                bring applied AI to real users.
              </p>
            </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">What I'm looking for</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Backend / Full‑Stack (TS/Go/Python)</li>
                <li>• AI/ML Engineer (applied)</li>
                <li>• Teams in Veneto (Padova/Verona/etc.)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- KLens Core Developer --- */}
      <section className="py-14 sm:py-20 bg-gray-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            KLens Core Developer
          </h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="md:col-span-2 text-base sm:text-lg text-gray-300 leading-relaxed mb-4">
              <p>
                Core developer and maintainer of <span className="text-cyan-300">KLens</span> — 
                NestJS + MongoDB document intelligence platform for Italian legal and real estate contracts. 
                Built production-ready AI extraction with 28 document types, per-type key-value extraction, 
                and hardened chat interfaces (100% jailbreak resistance in stress tests).
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">Tech Stack</h3>
              <p className="text-gray-300 leading-relaxed">
                NestJS backend, MongoDB, custom AI extraction pipelines. Supports multiple tenants 
                (Vega Carburanti, real estate agencies). Handles complex Italian contract parsing 
                with ML-powered field extraction.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">Production Ready</h3>
              <p className="text-gray-300 leading-relaxed">
                Stress-tested May 8: ALL jailbreak queries blocked. Multi-tenant architecture 
                with isolated data, RESTful APIs, and real-time document processing. Currently 
                serving production workloads for Italian legal tech.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Skills --- */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Beyond the Code
          </h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">AI Tech Wizard</h3>
              <p className="text-gray-300 leading-relaxed">
                Deep in AI tech: stays current on every breakthrough, builds BTC debate engines, synthetic datasets, fine-tunes with axolotl/unsloth, runs local inference. Not a vibecoder.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">Self-Hosting Pro</h3>
              <p className="text-gray-300 leading-relaxed">
                Homelab with Navidrome, Tailscale, pet speech bubble setup (F8→webhook→MQTT→WS). Plus tmux continuity daemon for persistent memory systems.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">Aesthetic Purist</h3>
              <p className="text-gray-300 leading-relaxed">
                Demands dark themes, proper typography, pixel text with zero anti-aliasing, self-hosted Press Start 2P font. High standards, no compromise on visuals.
              </p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-cyan-300">Real as Heck</h3>
              <p className="text-gray-300 leading-relaxed">
                Socratic trolling, firm pushback with humor, judges individuals not groups, rejects PC baggage. Authentic to the core, no performative crap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Skills --- */}
      <section className="py-14 sm:py-20 bg-gray-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {skills.map((skill) => (
              <motion.div
                key={skill}
                variants={item}
                className="bg-gray-800 border border-gray-700 rounded-xl px-3 sm:px-4 py-3 text-center hover:border-cyan-500 transition"
              >
                <span className="text-sm sm:text-base text-gray-300 font-medium">{skill}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- Projects --- */}
      <section id="projects" className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {projects.map((project) => (
              <div key={project.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6 hover:border-cyan-500/50 transition">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-400 mb-6">{project.description}</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {project.demo && (
                    <Link href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-center py-2 rounded-lg font-medium hover:opacity-90 transition">
                      Live Demo
                    </Link>
                  )}
                  <Link href={project.repo} target="_blank" rel="noopener noreferrer" className="flex-1 border border-gray-600 text-center py-2 rounded-lg hover:bg-gray-800 transition">
                    View Code
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact --- */}
      <section className="py-14 sm:py-20 bg-gray-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Let’s Work Together
          </h2>
          <p className="text-base sm:text-xl text-gray-300 mb-8">
            I’m open to internships and junior roles in Veneto. If you’re building something cool, let’s chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link href="mailto:gabriele.masiero2002@gmail.com" className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition inline-flex justify-center items-center gap-2">
              <Mail className="h-5 w-5" /> Send Email
            </Link>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-gray-400">
              <Link href="https://github.com/DixieIT" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition inline-flex items-center gap-2">
                <Github className="h-5 w-5" /> GitHub
              </Link>
              <Link href="https://www.linkedin.com/in/gabriele-masiero-24a7822a3" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition inline-flex items-center gap-2">
                <Linkedin className="h-5 w-5" /> LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-sm sm:text-base text-gray-400">
          <p>© {new Date().getFullYear()} Gabriele Masiero. All rights reserved.</p>
        </div>
      </footer>

      {/* --- SEO: Person schema --- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Gabriele Masiero",
            url: "https://dixieoff.me",
            sameAs: [
              "https://github.com/DixieIT",
              "https://www.linkedin.com/in/gabriele-masiero-24a7822a3"
            ],
            jobTitle: "Software & AI Engineer",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Veneto",
              addressCountry: "Italy"
            }
          })
        }}
      />
    </main>
  );
}
