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
    <main className="min-h-screen bg-tn-bg text-tn-text">
      {/* --- Hero --- */}
      <section className="min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center py-10 sm:py-0">
        <motion.div
          className="text-center max-w-5xl mx-auto px-4 sm:px-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col items-center gap-5 sm:gap-6 mb-6">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden ring-2 ring-tn-cyan/30">
              {/* Replace /me.jpg with your actual avatar */}
              <Image src="/me.png" alt="Gabriele Masiero headshot" fill className="object-cover" />
            </div>
            <div className="text-sm text-tn-muted flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Veneto, Italy
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] mb-4">
            <span className="bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">Gabriele </span>
            Masiero
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-tn-text mb-2">Final‑year Computer Science Student</p>
          <p className="text-base sm:text-lg bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent font-semibold mb-8">
            Software & AI Engineer • Multi‑Agent RL
          </p>

          {/* Quick "Now" badges for personality */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {nowBadges.map(({ label, icon: Icon }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-tn-cyan/30 bg-tn-cyan/10 px-3 py-1 text-xs sm:text-sm text-tn-cyan">
                <Icon className="h-4 w-4" /> {label}
              </span>
            ))}
          </div>

          <p className="text-tn-muted text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 px-1">
            I build pragmatic software and love turning research into impact. Currently finishing my thesis in
            <span className="text-tn-cyan"> Multi‑Agent Reinforcement Learning</span> and actively looking for roles in Veneto.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/resume.pdf"
              className="w-full sm:w-auto bg-gradient-to-r from-tn-blue to-tn-purple px-6 sm:px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition inline-flex items-center justify-center gap-2"
              prefetch={false}
              download
            >
              <FileDown className="h-5 w-5" /> Download Resume
            </Link>
            <Link
              href="#projects"
              className="w-full sm:w-auto border border-tn-cyan text-tn-cyan px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-tn-cyan hover:text-tn-bg transition"
            >
              View Projects
            </Link>
            <Link
              href="mailto:gabriele.masiero2002@gmail.com"
              className="w-full sm:w-auto border border-tn-border-light px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-tn-surface transition inline-flex items-center justify-center gap-2"
            >
              <Mail className="h-5 w-5" /> Contact Me
            </Link>
          </div>

          {/* Secondary links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base text-tn-muted">
            <Link href="https://dixieoff.me" target="_blank" rel="noopener noreferrer" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
              <Rocket className="h-4 w-4" /> Portfolio • dixieoff.me
            </Link>
            <span className="hidden sm:inline text-tn-subtle">•</span>
            <Link href="https://github.com/DixieIT" target="_blank" rel="noopener noreferrer" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
              <Github className="h-4 w-4" /> GitHub
            </Link>
            <span className="hidden sm:inline text-tn-subtle">•</span>
            <Link href="https://www.linkedin.com/in/gabriele-masiero-24a7822a3" target="_blank" rel="noopener noreferrer" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </Link>
            <span className="hidden sm:inline text-tn-subtle">•</span>
            <Link href="/todays-dev-checklist" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
              <ClipboardList className="h-4 w-4" /> Dev Checklist
            </Link>
          </div>
        </motion.div>
      </section>

      {/* --- About / Personal pitch --- */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            <div className="md:col-span-2 text-base sm:text-lg text-tn-text leading-relaxed">
              <p className="mb-4">
                I’m a builder at heart. From web platforms to research tooling, I value clean code, fast feedback loops,
                and delivering things people actually use. Recently I’ve worked with <span className="text-tn-cyan">BenchMARL</span>,
                <span className="text-tn-cyan"> PettingZoo</span>, and <span className="text-tn-cyan">VMAS</span> while exploring algorithms like
                MAPPO, MADDPG, and MASAC.
              </p>
              <p>
                My next step: contribute to a product team where I can own features end‑to‑end, keep learning, and
                bring applied AI to real users.
              </p>
            </div>
          <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">What I'm looking for</h3>
              <ul className="space-y-2 text-tn-text">
                <li>• Backend / Full‑Stack (TS/Go/Python)</li>
                <li>• AI/ML Engineer (applied)</li>
                <li>• Teams in Veneto (Padova/Verona/etc.)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- KLens Core Developer --- */}
      <section className="py-14 sm:py-20 bg-tn-surface/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            KLens Core Developer
          </h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="md:col-span-2 text-base sm:text-lg text-tn-text leading-relaxed mb-4">
              <p>
                Core developer and maintainer of <span className="text-tn-cyan">KLens</span> — 
                NestJS + MongoDB document intelligence platform for Italian legal and real estate contracts. 
                Built production-ready AI extraction with 28 document types, per-type key-value extraction, 
                and hardened chat interfaces (100% jailbreak resistance in stress tests).
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">Tech Stack</h3>
              <p className="text-tn-text leading-relaxed">
                NestJS backend, MongoDB, custom AI extraction pipelines. Supports multiple tenants. Handles complex Italian contract parsing 
                with ML-powered field extraction.
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">Production Ready</h3>
              <p className="text-tn-text leading-relaxed">
                Stress-tested May 8: ALL jailbreak queries blocked. Multi-tenant architecture 
                with isolated data, RESTful APIs, and real-time document processing. Currently 
                serving production workloads for Italian legal tech.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- lele-harness --- */}
      <section id="lele-harness" className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            lele-harness
          </h2>

          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-lg sm:text-xl text-tn-text leading-relaxed">
              Most AI agent frameworks are black boxes — you configure them and hope.
              <span className="text-white font-semibold"> lele-harness runs on the opposite philosophy:</span> a
              CLI-first agent harness small enough to read end to end.
            </p>
            <p className="text-base sm:text-lg text-tn-muted mt-5 leading-relaxed">
              A 535-line ReAct loop you can read in an afternoon. Core actions are native JSON tools —
              exactly the shape models are trained to call. Everything else is just an executable on your
              <code className="text-tn-cyan"> PATH</code>, in any language. No framework to fight, no SDK,
              no platform lock-in — an agent that works <em>with</em> you, not behind your back.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-8">
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-3 text-tn-cyan">You Can Read the Whole Thing</h3>
              <p className="text-tn-text leading-relaxed text-sm sm:text-base">
                The loop is a single 535-line file — no agent framework underneath, no hidden control flow.
                Tools are native JSON —
                <code className="text-tn-cyan"> read_file</code>,
                <code className="text-tn-cyan"> write_file</code>,
                <code className="text-tn-cyan"> edit_file</code>,
                <code className="text-tn-cyan"> bash</code> —
                the exact function-calling format models are trained on.
                <span className="text-white"> What you see is what the model gets. No surprises.</span>
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-3 text-tn-cyan">You Own the Stack</h3>
              <p className="text-tn-text leading-relaxed text-sm sm:text-base">
                Any OpenAI-compatible provider — OpenRouter, a local vLLM, whatever you run. Skills are
                executables on <code className="text-tn-cyan">PATH</code> in any language; sub-agents are
                just markdown files in a folder, orchestrated in parallel from a small script.
                <span className="text-white"> No SDK. No lock-in. No &ldquo;works on my machine.&rdquo;</span>
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-3 text-tn-cyan">You Talk While It Works</h3>
              <p className="text-tn-text leading-relaxed text-sm sm:text-base">
                Type while the agent runs — your message drops into the live turn. Auto-compaction kicks in
                at 80% of the model&rsquo;s real context window, and post-turn compile checks feed errors
                straight back to the model.
                <span className="text-white"> Built for people who code <em>with</em> AI, not people who babysit it.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Skills --- */}
      <section className="py-14 sm:py-20 bg-tn-surface/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            Beyond the Code
          </h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">AI Tech Wizard</h3>
              <p className="text-tn-text leading-relaxed">
                Deep in AI tech: stays current on every breakthrough, builds BTC debate engines, synthetic datasets, fine-tunes with axolotl/unsloth, runs local inference. Not a vibecoder.
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">Self-Hosting Pro</h3>
              <p className="text-tn-text leading-relaxed">
                Homelab with Navidrome, Tailscale, pet speech bubble setup (F8→webhook→MQTT→WS). Plus tmux continuity daemon for persistent memory systems.
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">Aesthetic Purist</h3>
              <p className="text-tn-text leading-relaxed">
                Demands dark themes, proper typography, pixel text with zero anti-aliasing, self-hosted Press Start 2P font. High standards, no compromise on visuals.
              </p>
            </div>
            <div className="bg-tn-surface/50 border border-tn-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-semibold mb-4 text-tn-cyan">Real as Heck</h3>
              <p className="text-tn-text leading-relaxed">
                Socratic trolling, firm pushback with humor, judges individuals not groups, rejects PC baggage. Authentic to the core, no performative crap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Skills --- */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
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
                className="bg-tn-bg border border-tn-border-light rounded-xl px-3 sm:px-4 py-3 text-center hover:border-tn-cyan transition"
              >
                <span className="text-sm sm:text-base text-tn-text font-medium">{skill}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- Projects --- */}
      <section id="projects" className="py-14 sm:py-20 bg-tn-surface/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-12 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {projects.map((project) => (
              <div key={project.title} className="bg-tn-surface-alt border border-tn-border rounded-2xl p-5 sm:p-6 hover:border-tn-cyan/50 transition">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 bg-tn-cyan/20 text-tn-cyan rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-tn-muted mb-6">{project.description}</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {project.demo && (
                    <Link href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-tn-blue to-tn-purple text-center py-2 rounded-lg font-medium hover:opacity-90 transition">
                      Live Demo
                    </Link>
                  )}
                  <Link href={project.repo} target="_blank" rel="noopener noreferrer" className="flex-1 border border-tn-border-light text-center py-2 rounded-lg hover:bg-tn-surface transition">
                    View Code
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact --- */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-tn-cyan to-tn-purple bg-clip-text text-transparent">
            Let’s Work Together
          </h2>
          <p className="text-base sm:text-xl text-tn-text mb-8">
            I’m open to internships and junior roles in Veneto. If you’re building something cool, let’s chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link href="mailto:gabriele.masiero2002@gmail.com" className="w-full sm:w-auto bg-gradient-to-r from-tn-blue to-tn-purple px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition inline-flex justify-center items-center gap-2">
              <Mail className="h-5 w-5" /> Send Email
            </Link>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-tn-muted">
              <Link href="https://github.com/DixieIT" target="_blank" rel="noopener noreferrer" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
                <Github className="h-5 w-5" /> GitHub
              </Link>
              <Link href="https://www.linkedin.com/in/gabriele-masiero-24a7822a3" target="_blank" rel="noopener noreferrer" className="hover:text-tn-cyan transition inline-flex items-center gap-2">
                <Linkedin className="h-5 w-5" /> LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 border-t border-tn-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-sm sm:text-base text-tn-muted">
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
