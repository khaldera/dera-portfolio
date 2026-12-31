"use client";

import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  ArrowRight,
  X,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
  type Transition,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ---- Inline brand icon SVGs ---- */
function IconLinkedin({ size = 17, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452H17.21v-5.569c0-1.328-.025-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.985V9h3.102v1.561h.046c.432-.816 1.487-1.676 3.062-1.676 3.274 0 3.878 2.154 3.878 4.955v6.612zM5.337 7.433a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zm1.552 13.019H3.783V9h3.106v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  );
}
function IconGithub({ size = 17, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
function IconInstagram({ size = 17, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

/* ============================================================
   TYPES
   ============================================================ */
interface NavLinkItem {
  num: string;
  label: string;
  href: string;
}

/* ============================================================
   DATA
   ============================================================ */
const NAV_LINKS: NavLinkItem[] = [
  { num: "01", label: "HOME", href: "#home" },
  { num: "02", label: "ABOUT", href: "#about" },
  { num: "03", label: "EXPERIENCES", href: "#experiences" },
  { num: "04", label: "PROJECTS", href: "#projects" },
  { num: "05", label: "ACHIEVEMENTS", href: "#achievements" },
  { num: "06", label: "CONTACT", href: "#contact" },
];

const EXPERIENCES = [
  {
    num: "01",
    role: "Grantee Paragon Scholarship Program (PSP)",
    company: "ParagonCorp",
    badge: "Contract",
    period: "Des 2026 – Saat ini",
    highlight: "Top 0.82% of 46,600+ applicants",
    tags: ["Scholarship", "Leadership", "Development"],
  },
  {
    num: "02",
    role: "Frontend Web Developer Mentor & Web Deployment Facilitator",
    company: "Workshop Riset Informatika",
    badge: "Sukarela",
    period: "Okt 2026 – Saat ini",
    highlight: "Hacktober WRI & Jagoan Hosting",
    tags: ["HTML/CSS/JS", "Tailwind", "Mentoring"],
  },
  {
    num: "03",
    role: "Kakak Asuh / Youth Mentor Beasiswa Amartha Cendekia 5",
    company: "Amartha Financial",
    badge: "Sukarela",
    period: "Okt 2026 – Saat ini",
    highlight: "Youth Mentoring Program",
    tags: ["Mentoring", "Leadership", "Education"],
  },
  {
    num: "04",
    role: "Secretary 2 — 42nd Anniversary Event (AMCOS-42)",
    company: "SMAN 1 Purwosari",
    badge: "Kepanitiaan",
    period: "Nov 2025 – Feb 2026",
    highlight: "Event Management",
    tags: ["Administration", "Event", "Secretary"],
  },
];

const PROJECTS = [
  {
    num: "01",
    title: "Sakuin",
    subtitle: "UI/UX Case Study — Personal Finance App",
    description:
      "Aplikasi manajemen keuangan & sinking fund untuk mahasiswa pengguna QRIS. Dirancang dengan pendekatan user-centered design untuk meningkatkan literasi keuangan mahasiswa.",
    highlights: [
      "User research & persona development",
      "High-fidelity Figma prototype",
      "Responsive HTML/CSS implementation",
      "Deployed via GitHub Pages",
    ],
    tags: ["Figma", "Google Stitch", "HTML/CSS", "GitHub Pages"],
    links: [
      { label: "Live Demo", url: "https://khaldera.github.io/sakuin/" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/vtraX6L8HNGeEiy9KTy8IL/Sakuin-%E2%80%94-Mobile-Finance-App?node-id=0-1&t=U7k9PIlGXUTG8um0-1",
      },
    ],
    color: "#320B35",
    image: "/images/sakuin.png",
  },
  {
    num: "02",
    title: "Peduli Wargi",
    subtitle: "Civic Reporting & Shelter Donation Platform",
    description:
      "Platform pelaporan warga & donasi shelter. Semifinalis STACK GDGoC ITB Hackathon 2026 bersama Tim Izin Kompe. Dibangun dengan metodologi Agile.",
    highlights: [
      "Semifinalist STACK GDGoC ITB Hackathon 2026",
      "Full-stack Next.js + Laravel + MySQL",
      "Team Izin Kompe, Agile methodology",
      "Civic tech & social impact focus",
    ],
    tags: ["Next.js", "Laravel", "MySQL", "Agile"],
    links: [
      { label: "Live Demo", url: "https://peduliwargi.vercel.app" },
      { label: "GitHub", url: "https://github.com/khaldera" },
    ],
    color: "#5C3A1E",
    image: "/images/peduli-wargi.png",
  },
  {
    num: "03",
    title: "Life Dashboard",
    subtitle: "Software Engineering Mini-Project — RevoU Coding Camp",
    description:
      "Dashboard web interaktif berisi Focus Timer, To-Do List, dan Quick Links. Dibangun selama Coding Camp RevoU dengan HTML, CSS, dan JavaScript vanilla.",
    highlights: [
      "Focus Timer with Pomodoro technique",
      "Dynamic To-Do List with localStorage",
      "Quick Links dashboard",
      "Pure HTML/CSS/JavaScript — no frameworks",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Live Demo", url: "https://khaldera.github.io/CodingCamp-7Sept26-KhalishahAzzahraDellanggra/" },
      { label: "GitHub", url: "https://github.com/khaldera" },
    ],
    color: "#1A3A5C",
    image: "/images/revou.png",
  },
];

const ACHIEVEMENTS = [
  "Semifinalist STACK GDGoC ITB Hackathon 2026",
  "Awardee Beasiswa Amartha Cendekia Batch 4 (from 17,954+ applicants)",
  "Learning & Leadership Camp 14 Awardee — Class Secretary B22 & Team Leader 6 (MAI Institute)",
  "Bronze Medalist Social & Humanities OSA 2025 (Universitas Airlangga)",
  "Gold Medalist Economics KSOB 2025 (A+)",
  "Gold Medalist PKN Airlangga Youth Olympiad 2025",
  "2nd Winner News Anchor SMANESA Got Talent 2025",
  "Bronze Medalist Sociology NOOC 2.1 2025",
  "Gold Medalist Sociology LSN 2025 (A+)",
  "Honorable Mention Sociology NOOC 2.0 2025",
  "Gold Medalist Sociology OSPENAS 2025 (A+)",
  "Finalist Duta Adiwiyata 2024",
  "1st Runner Up Duta Ayu SMANESA 2024",
];

const SKILLS = [
  "Front-End Development", "Next.js", "React", "HTML", "CSS", "JavaScript",
  "Tailwind CSS", "Java", "Git", "GitHub", "Information Systems", "UI/UX Design",
  "Figma", "Product Design", "AI", "Teamwork", "Agile",
  "Cross-functional Collaborations", "Youth Mentoring", "Problem Solving",
  "Critical Thinking", "Analytical Skills", "Leadership", "Administration",
  "Event Management", "Public Speaking", "Presentation Skills", "News Anchoring",
  "Personal Branding", "Economic Analysis", "Civic Education",
];

const MARQUEE_ITEMS = [
  "HTML", "CSS", "JAVASCRIPT", "NEXT.JS", "TAILWIND CSS", "FIGMA",
  "UI/UX DESIGN", "MENTORING", "PUBLIC SPEAKING", "LEADERSHIP", "SOCIAL IMPACT", "JAVA", "GIT",
  "HTML", "CSS", "JAVASCRIPT", "NEXT.JS", "TAILWIND CSS", "FIGMA",
  "UI/UX DESIGN", "MENTORING", "PUBLIC SPEAKING", "LEADERSHIP", "SOCIAL IMPACT", "JAVA", "GIT",
];

/* ============================================================
   MOTION VARIANTS
   ============================================================ */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN: [number, number, number, number] = [0.55, 0, 0.75, 0];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay: i * 0.08 } as Transition,
  }),
};

const heroLeft: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const drawerVariants: Variants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.42, ease: EASE_OUT } as Transition },
  exit: { x: "100%", transition: { duration: 0.32, ease: EASE_IN } as Transition },
};

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } as Transition },
  exit: { opacity: 0, transition: { duration: 0.25 } as Transition },
};

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar({ onMenuOpen }: { onMenuOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      style={{
        height: "72px",
        ...(scrolled ? { background: "rgba(247,245,234,0.95)", borderBottom: "1px solid #E5DFD0" } : {}),
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
            style={{ background: "#320B35", color: "#F7F5EA" }}
          >
            D
          </motion.div>
          <span className="text-xs font-semibold font-jakarta" style={{ letterSpacing: "0.18em", color: "#320B35" }}>
            DERA / PORTFOLIO
          </span>
        </a>

        <motion.button
          onClick={onMenuOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest font-jakarta transition-all duration-300"
          style={{ border: "1px solid #320B35", color: "#320B35", background: "transparent" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#320B35";
            (e.currentTarget as HTMLButtonElement).style.color = "#F7F5EA";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#320B35";
          }}
        >
          MENU <span className="text-base leading-none">+</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}

/* ============================================================
   DRAWER MENU
   ============================================================ */
function DrawerMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const shouldReduceMotion = useReducedMotion();

  const handleNavClick = (href: string) => {
    onClose();
    if (href === "#home") {
      setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
    } else {
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            variants={shouldReduceMotion ? undefined : backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            key="panel"
            variants={shouldReduceMotion ? undefined : drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 z-50 h-screen w-full max-w-sm flex flex-col justify-between p-10 dark-grid"
            style={{ background: "#320B35" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 80% 50% at 80% 0%, rgba(230,211,179,0.12) 0%, transparent 70%)" }}
            />

            <div className="relative z-10">
              <div className="flex justify-end mb-12">
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-sm font-semibold tracking-widest font-jakarta transition-colors"
                  style={{ color: "rgba(247,245,234,0.6)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#F7F5EA")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(247,245,234,0.6)")}
                >
                  CLOSE <X size={16} />
                </motion.button>
              </div>

              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.num}
                    onClick={() => handleNavClick(link.href)}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: EASE_OUT }}
                    whileHover={{ x: 6 }}
                    className="group flex items-baseline gap-4 py-3 text-left w-full transition-all duration-200"
                    style={{ borderBottom: "1px solid rgba(247,245,234,0.08)" }}
                  >
                    <span className="text-xs font-jakarta font-medium" style={{ color: "#E6D3B3" }}>
                      {link.num}
                    </span>
                    <span className="text-2xl font-bold tracking-tight font-jakarta" style={{ color: "rgba(247,245,234,0.75)" }}>
                      {link.label}
                    </span>
                    <ChevronRight size={16} className="ml-auto" style={{ color: "rgba(247,245,234,0.25)" }} />
                  </motion.button>
                ))}
              </nav>
            </div>

            <div className="relative z-10">
              <div className="flex gap-4 mb-6">
                {[
                  { href: "https://www.linkedin.com/in/khalishah-dellanggra", icon: <IconLinkedin size={18} /> },
                  { href: "https://github.com/khaldera", icon: <IconGithub size={18} /> },
                  { href: "https://instagram.com/_dderaa", icon: <IconInstagram size={18} /> },
                ].map((s, i) => (
                  <motion.a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.2 }}
                    style={{ color: "rgba(247,245,234,0.45)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#F7F5EA")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(247,245,234,0.45)")}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
              <p className="text-xs font-jakarta" style={{ color: "rgba(247,245,234,0.25)" }}>
                © 2026 Khalishah Azzahra Dellanggra
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */
function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center dot-grid"
      style={{ background: "#F7F5EA" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(50,11,53,0.05) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT — stagger children */}
          <motion.div
            className="flex flex-col gap-7"
            variants={shouldReduceMotion ? undefined : heroLeft}
            initial="hidden"
            animate="visible"
          >
            {/* Social icons */}
            <motion.div className="flex items-center gap-4" variants={shouldReduceMotion ? undefined : fadeUp} custom={0}>
              {[
                { href: "https://www.linkedin.com/in/khalishah-dellanggra", icon: <IconLinkedin size={17} />, label: "LinkedIn" },
                { href: "https://github.com/khaldera", icon: <IconGithub size={17} />, label: "GitHub" },
                { href: "https://instagram.com/_dderaa", icon: <IconInstagram size={17} />, label: "Instagram" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.2, color: "#320B35" }}
                  style={{ color: "#664D68" }}
                >
                  {s.icon}
                </motion.a>
              ))}
              <div className="h-px flex-1 max-w-16" style={{ background: "#E5DFD0" }} />
            </motion.div>

            {/* Location */}
            <motion.div className="flex items-center gap-2" variants={shouldReduceMotion ? undefined : fadeUp} custom={1}>
              <MapPin size={12} style={{ color: "#320B35" }} />
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>
                MALANG, INDONESIA
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={shouldReduceMotion ? undefined : fadeUp} custom={2}>
              <h1
                className="font-jakarta font-bold leading-tight"
                style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", lineHeight: 1.1, color: "#320B35" }}
              >
                Hi, I&apos;m{" "}
                <span className="font-playfair italic" style={{ color: "#320B35" }}>
                  Dera.
                </span>
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              className="font-jakarta font-semibold text-lg"
              style={{ color: "#320B35" }}
              variants={shouldReduceMotion ? undefined : fadeUp}
              custom={3}
            >
              Design, Tech &amp; Social Impact Enthusiast
            </motion.p>

            {/* Description */}
            <motion.p
              className="font-jakarta text-base leading-relaxed max-w-md"
              style={{ color: "#664D68" }}
              variants={shouldReduceMotion ? undefined : fadeUp}
              custom={4}
            >
              Mahasiswa D4 Sistem Informasi Bisnis Polinema &amp;
              Grantee Paragon Scholarship 2026. Berfokus pada pengembangan antarmuka web, mentoring, dan inisiatif yang berdampak bagi sekitar.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="flex flex-wrap gap-3" variants={shouldReduceMotion ? undefined : fadeUp} custom={5}>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, opacity: 0.9 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wide font-jakarta"
                style={{ background: "#320B35", color: "#F7F5EA" }}
              >
                LIHAT PROYEK
                <ArrowRight size={15} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/khalishah-dellanggra"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, background: "#320B35", color: "#F7F5EA" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wide font-jakarta"
                style={{ border: "1px solid #320B35", color: "#320B35", background: "transparent" }}
              >
                <IconLinkedin size={15} />
                LINKEDIN
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT — Hero Card */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
          >
            <div
              className="relative rounded-3xl p-8 flex flex-col items-center gap-5 w-full max-w-sm"
              style={{ background: "#320B35" }}
            >
              <div
                className="absolute top-5 right-5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest font-jakarta flex items-center gap-1.5"
                style={{ background: "rgba(230,211,179,0.15)", color: "#E6D3B3", border: "1px solid rgba(230,211,179,0.3)" }}
              >
                <MapPin size={10} />
                MALANG, ID
              </div>

              <div
                className="relative w-40 h-40 rounded-full flex items-center justify-center"
                style={{ border: "2px dashed rgba(247,245,234,0.30)", padding: "6px" }}
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img
                    src="/images/dera-profile.jpeg"
                    alt="Khalishah Azzahra Dellanggra"
                    className="w-full h-full object-cover object-top rounded-full"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        parent.style.background = "#4A1050";
                        parent.innerHTML =
                          '<span style="font-family:\'Playfair Display\',Georgia,serif;color:#F7F5EA;font-size:3rem;font-style:italic;font-weight:700;display:flex;align-items:center;justify-content:center;width:100%;height:100%;">D</span>';
                      }
                    }}
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="font-jakarta font-bold text-xl leading-tight" style={{ color: "#F7F5EA" }}>
                  Khalishah
                </p>
                <p className="font-playfair italic text-lg leading-tight" style={{ color: "#E6D3B3" }}>
                  Azzahra D.
                </p>
              </div>

              <p className="font-jakarta text-xs text-center leading-relaxed" style={{ color: "rgba(247,245,234,0.5)" }}>
                Design, Tech &amp; Social Impact Enthusiast
                <br />
                D4 Business Information Systems Polinema
              </p>

              <div
                className="px-4 py-2 rounded-full text-xs font-semibold font-jakarta flex items-center gap-2"
                style={{ background: "rgba(230,211,179,0.15)", color: "#E6D3B3", border: "1px solid rgba(230,211,179,0.25)" }}
              >
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: "#E6D3B3" }} />
                Available for internship
              </div>

              <div
                className="w-full pt-4 flex flex-wrap justify-center gap-2"
                style={{ borderTop: "1px solid rgba(247,245,234,0.08)" }}
              >
                {["Paragon Scholarship Grantee 2026", "UI/UX • Frontend • Mentoring"].map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-full text-xs font-jakarta font-medium"
                    style={{ background: "rgba(247,245,234,0.07)", color: "rgba(247,245,234,0.55)" }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-16 md:h-20" style={{ display: "block" }}>
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="#320B35" />
        </svg>
      </div>
    </section>
  );
}

/* ============================================================
   ABOUT SECTION — GSAP SplitText word reveal
   ============================================================ */
function AboutSection() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Label fade-in
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1, y: 0, duration: 0.6,
          scrollTrigger: { trigger: labelRef.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );

      // SplitText word-by-word reveal on the statement
      if (statementRef.current) {
        const split = new SplitText(statementRef.current, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0, y: 20, filter: "blur(4px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.55,
            ease: "power3.out",
            stagger: 0.04,
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
            onComplete: () => split.revert(),
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 dark-grid overflow-hidden"
      style={{ background: "#320B35" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(230,211,179,0.08) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span
          ref={labelRef}
          className="inline-block text-xs font-semibold tracking-[0.3em] mb-8 font-jakarta"
          style={{ color: "#E6D3B3", opacity: 0 }}
        >
          ABOUT
        </span>

        <p
          ref={statementRef}
          className="font-jakarta leading-relaxed mx-auto"
          style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", color: "rgba(247,245,234,0.60)", maxWidth: "780px" }}
        >
          A curious mind at the intersection of{" "}
          <span className="font-semibold" style={{ color: "#F7F5EA" }}>
            design, technology, and social impact
          </span>{" "}
          — crafting thoughtful web experiences while{" "}
          <span className="font-semibold" style={{ color: "#E6D3B3" }}>
            leading, mentoring, and growing with communities.
          </span>
        </p>
      </div>

      <div
        className="relative z-10 mt-16 overflow-hidden"
        style={{ borderTop: "1px solid rgba(247,245,234,0.07)", borderBottom: "1px solid rgba(247,245,234,0.07)" }}
      >
        <div className="marquee-track py-4">
          {MARQUEE_ITEMS.map((item, i) => (
            <span
              key={i}
              className="font-jakarta font-semibold text-sm tracking-[0.25em] mx-6 whitespace-nowrap"
              style={{ color: i % 3 === 0 ? "#E6D3B3" : "rgba(247,245,234,0.28)" }}
            >
              {item}
              <span className="mx-6 inline-block" style={{ color: "rgba(230,211,179,0.35)" }}>•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EXPERIENCES SECTION
   ============================================================ */
function ExperiencesSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, headingRef.current],
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="relative py-28 dark-grid overflow-hidden"
      style={{ background: "#320B35" }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-jakarta font-black whitespace-nowrap"
          style={{ fontSize: "clamp(6rem, 15vw, 14rem)", color: "rgba(247,245,234,0.03)", letterSpacing: "-0.02em" }}
        >
          EXPERIENCES
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <span
            ref={labelRef}
            className="inline-block text-xs font-semibold tracking-[0.3em] mb-4 font-jakarta"
            style={{ color: "#E6D3B3", opacity: 0 }}
          >
            CAREER RECORD
          </span>
          <h2
            ref={headingRef}
            className="font-jakarta font-black"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1, color: "#F7F5EA", opacity: 0 }}
          >
            EXPERIENCES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: i * 0.08 }}
              whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(50,11,53,0.18)" }}
              className="group relative rounded-2xl p-7 overflow-hidden"
              style={{ background: "#F7F5EA" }}
            >
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ background: "#320B35" }}
              />
              <span className="font-playfair italic font-bold text-5xl mb-4 block" style={{ color: "#320B35", opacity: 0.2, lineHeight: 1 }}>
                {exp.num}
              </span>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4 font-jakarta" style={{ background: "#EBE4D4", color: "#320B35" }}>
                {exp.badge}
              </span>
              <h3 className="font-jakarta font-bold text-lg mb-2 leading-snug" style={{ color: "#320B35" }}>{exp.role}</h3>
              <p className="font-jakarta font-semibold text-sm mb-2" style={{ color: "#664D68" }}>{exp.company}</p>
              <p className="font-jakarta text-xs mb-3" style={{ color: "#664D68" }}>{exp.period}</p>
              <p className="font-jakarta text-xs italic" style={{ color: "#320B35" }}>✦ {exp.highlight}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {exp.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-jakarta" style={{ background: "#EBE4D4", color: "#320B35", border: "1px solid rgba(50,11,53,0.12)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROJECTS SECTION
   ============================================================ */
function ProjectsSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, headingRef.current],
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 dot-grid"
      style={{ background: "#F7F5EA" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(50,11,53,0.04) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span
            ref={labelRef}
            className="inline-block text-xs font-semibold tracking-[0.3em] mb-4 font-jakarta"
            style={{ color: "#664D68", opacity: 0 }}
          >
            PORTFOLIO SHOWCASE
          </span>
          <h2
            ref={headingRef}
            className="font-jakarta font-black"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1, color: "#320B35", opacity: 0 }}
          >
            SELECTED PROJECTS
          </h2>
        </div>

        <div className="flex flex-col gap-10">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className={`group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Visual Preview — parallax fade */}
              <motion.div
                className="relative rounded-2xl overflow-hidden aspect-video"
                style={{ border: "1px solid #E5DFD0" }}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                <div
                  className="absolute top-0 left-0 right-0 z-10 h-9 flex items-center px-3 gap-2 shrink-0"
                  style={{ background: "rgba(255,255,255,0.92)", borderBottom: "1px solid #E5DFD0" }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 h-4 rounded-md flex items-center px-2 font-jakarta" style={{ background: "#F0EDE4", color: "#A89CAE", fontSize: "10px" }}>
                    {proj.title.toLowerCase()}.app
                  </div>
                </div>
                <div className="absolute inset-0 top-9 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </motion.div>

              {/* Info */}
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <span className="font-playfair italic font-bold text-5xl leading-none" style={{ color: `${proj.color}25` }}>
                    {proj.num}
                  </span>
                  <div>
                    <h3 className="font-jakarta font-black text-2xl leading-tight" style={{ color: "#320B35" }}>{proj.title}</h3>
                    <p className="font-jakarta text-sm mt-1" style={{ color: "#664D68" }}>{proj.subtitle}</p>
                  </div>
                </div>

                <p className="font-jakarta text-sm leading-relaxed" style={{ color: "#664D68" }}>{proj.description}</p>

                <ul className="flex flex-col gap-2">
                  {proj.highlights.map((h) => (
                    <li key={h} className="font-jakarta text-xs flex items-start gap-2" style={{ color: "#320B35" }}>
                      <span style={{ color: "#664D68" }} className="mt-0.5 shrink-0">✦</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.06 }}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold font-jakarta cursor-default"
                      style={{ background: "#EBE4D4", color: "#320B35" }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {proj.links.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04, background: "#320B35", color: "#F7F5EA" }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold font-jakarta"
                      style={{ border: "1px solid #320B35", color: "#320B35" }}
                    >
                      {link.label}
                      <ExternalLink size={12} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   ACHIEVEMENTS SECTION
   ============================================================ */
function AchievementsSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, headingRef.current],
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.1,
          scrollTrigger: { trigger: headingRef.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-28 dot-grid"
      style={{ background: "#F7F5EA" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 30% 50%, rgba(50,11,53,0.03) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span
            ref={labelRef}
            className="inline-block text-xs font-semibold tracking-[0.3em] mb-4 font-jakarta"
            style={{ color: "#664D68", opacity: 0 }}
          >
            BACKGROUND & CREDENTIALS
          </span>
          <h2
            ref={headingRef}
            className="font-jakarta font-black"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1, color: "#320B35", opacity: 0 }}
          >
            EDUCATION, ACHIEVEMENTS
            <br />
            <span style={{ color: "#664D68" }}>&amp; SKILLS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(50,11,53,0.08)" }}
            className="rounded-2xl p-7 col-span-1 md:col-span-2 lg:col-span-1"
            style={{ background: "#FFFFFF", border: "1px solid #E5DFD0" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">🎓</span>
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>EDUCATION</span>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-jakarta font-bold text-base mb-1" style={{ color: "#320B35" }}>Politeknik Negeri Malang</h3>
                <p className="font-jakarta text-xs mb-2" style={{ color: "#664D68" }}>D4 Business Information Systems</p>
                <p className="font-jakarta text-xs mb-2" style={{ color: "#664D68" }}>Jun 2026 – 2030</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-jakarta font-semibold" style={{ background: "#EBE4D4", color: "#320B35" }}>PSP Grantee 2026</span>
              </div>
              <div className="pt-5 border-t" style={{ borderColor: "#E5DFD0" }}>
                <h3 className="font-jakarta font-bold text-base mb-1" style={{ color: "#320B35" }}>SMA Negeri 1 Purwosari</h3>
                <p className="font-jakarta text-xs mb-2" style={{ color: "#664D68" }}>IPS · Jul 2023 – Mei 2026</p>
                <p className="font-jakarta text-xs font-semibold" style={{ color: "#320B35" }}>IPK 88.66</p>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.08 }}
            whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(50,11,53,0.08)" }}
            className="rounded-2xl p-7 md:col-span-2"
            style={{ background: "#FFFFFF", border: "1px solid #E5DFD0" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">🏆</span>
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>HONORS & ACHIEVEMENTS</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ACHIEVEMENTS.map((item, i) => (
                <div key={i} className="flex items-start gap-2 font-jakarta text-xs leading-relaxed" style={{ color: "#320B35" }}>
                  <span className="shrink-0 mt-0.5 font-bold" style={{ color: "#664D68" }}>✦</span>
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certification */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.12 }}
            whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(50,11,53,0.08)" }}
            className="rounded-2xl p-7"
            style={{ background: "#FFFFFF", border: "1px solid #E5DFD0" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">📜</span>
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>CERTIFICATION</span>
            </div>
            <h3 className="font-jakarta font-bold text-sm mb-2" style={{ color: "#320B35" }}>Seminar Pengembangan Kompetensi Mahasiswa di Era Digital</h3>
            <p className="font-jakarta text-xs mb-1" style={{ color: "#664D68" }}>Ceritra Academy · Okt 2026</p>
            <p className="font-jakarta text-xs font-mono" style={{ color: "#320B35" }}>ID: 009/COP/CEKI/X/2026</p>
          </motion.div>

          {/* Organizations */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.16 }}
            whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(50,11,53,0.08)" }}
            className="rounded-2xl p-7"
            style={{ background: "#FFFFFF", border: "1px solid #E5DFD0" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">🌿</span>
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>ORGANIZATIONS</span>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { name: "Badminton Extracurricular SMANESA", period: "2023 – 2025" },
                { name: "Gitapranata Extracurricular SMANESA", period: "2023 – 2025" },
                { name: "DKG MTsN 3 Malang / Pratama Putri", period: "2021 – 2022" },
              ].map((org) => (
                <div key={org.name}>
                  <p className="font-jakarta font-semibold text-xs mb-0.5" style={{ color: "#320B35" }}>{org.name}</p>
                  <p className="font-jakarta text-xs" style={{ color: "#664D68" }}>{org.period}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.2 }}
            className="rounded-2xl p-7 md:col-span-2 lg:col-span-3"
            style={{ background: "#FFFFFF", border: "1px solid #E5DFD0" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg">⚡</span>
              <span className="text-xs font-semibold tracking-[0.2em] font-jakarta" style={{ color: "#664D68" }}>SKILLS & COMPETENCIES</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.3, delay: i * 0.018, ease: "easeOut" }}
                  whileHover={{ scale: 1.08, background: "#320B35", color: "#F7F5EA" }}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold font-jakarta cursor-default"
                  style={{ background: "#EBE4D4", color: "#320B35" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER / CONTACT
   ============================================================ */
function FooterSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        const split = new SplitText(headingRef.current, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0, y: 24 },
          {
            opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.07,
            onComplete: () => split.revert(),
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1, y: 0, duration: 0.5,
          scrollTrigger: { trigger: labelRef.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative py-28 dark-grid overflow-hidden"
      style={{ background: "#320B35" }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-jakarta font-black whitespace-nowrap"
          style={{ fontSize: "clamp(5rem, 12vw, 11rem)", color: "rgba(247,245,234,0.03)", letterSpacing: "-0.02em" }}
        >
          CONTACT
        </span>
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(230,211,179,0.10) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-10">
        <span
          ref={labelRef}
          className="text-xs font-semibold tracking-[0.3em] font-jakarta"
          style={{ color: "#E6D3B3", opacity: 0 }}
        >
          GET IN TOUCH • MALANG, INDONESIA
        </span>

        <h2
          ref={headingRef}
          className="font-jakarta font-black leading-tight"
          style={{ fontSize: "clamp(2.2rem, 7vw, 5.5rem)", color: "#F7F5EA" }}
        >
          LET&apos;S WORK
          <br />
          <span className="font-playfair italic" style={{ color: "#E6D3B3" }}>TOGETHER</span>
        </h2>

        <motion.a
          href="https://www.linkedin.com/in/khalishah-dellanggra"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-jakarta font-bold text-sm tracking-widest"
          style={{ background: "#F7F5EA", color: "#320B35", boxShadow: "0 8px 40px rgba(0,0,0,0.25)" }}
        >
          <IconLinkedin size={16} />
          CONNECT ON LINKEDIN
        </motion.a>

        <div
          className="flex items-center gap-8 pt-4 w-full justify-center"
          style={{ borderTop: "1px solid rgba(247,245,234,0.08)" }}
        >
          {[
            { label: "GITHUB", href: "https://github.com/khaldera", icon: <IconGithub size={14} /> },
            { label: "LINKEDIN", href: "https://www.linkedin.com/in/khalishah-dellanggra", icon: <IconLinkedin size={14} /> },
            { label: "INSTAGRAM", href: "https://instagram.com/_dderaa", icon: <IconInstagram size={14} /> },
          ].map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ color: "#E6D3B3" }}
              className="flex items-center gap-2 font-jakarta text-xs font-semibold tracking-[0.2em]"
              style={{ color: "rgba(247,245,234,0.35)" }}
            >
              {s.icon}
              {s.label}
            </motion.a>
          ))}
        </div>

        <motion.p
          className="font-jakarta text-xs"
          style={{ color: "rgba(247,245,234,0.22)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          © 2026 Khalishah Azzahra Dellanggra (Dera). All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}

/* ============================================================
   SCROLL TO TOP BUTTON
   ============================================================ */
function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-top"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-30 w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: "#320B35", color: "#F7F5EA" }}
          aria-label="Scroll to top"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 3L14 10H2L8 3Z" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <Navbar onMenuOpen={() => setMenuOpen(true)} />
      <DrawerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperiencesSection />
        <ProjectsSection />
        <AchievementsSection />
        <FooterSection />
      </main>
      <ScrollToTop />
    </>
  );
}
