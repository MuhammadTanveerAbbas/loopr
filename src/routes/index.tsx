import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import {
  ArrowRight,
  Brain,
  Heart,
  Layout,
  Linkedin,
  Mail,
  Twitter,
  Sparkles,
  Target,
  BarChart3,
  Workflow,
  CheckCircle2,
  Github,
  Shield,
  Clock,
  ChevronDown,
  TrendingUp,
  X,
  Menu,
  DollarSign,
  Users,
  MessageSquare,
  Rocket,
  Timer,
  Bot,
  Gauge,
  MailSearch,
  Columns2,
  CreditCard,
  BellOff,
  Download,
  UserCheck,
  Building2,
  Table,
  LayoutList,
} from "lucide-react";
import { LoopMark, BrandLockup } from "@/components/ui/logo";

const CURRENT_YEAR = new Date().getFullYear();

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loopr - A Focused CRM for Solo Founders Running Outbound" },
      {
        name: "description",
        content:
          "Loopr is a lightweight CRM for solo founders. Track leads in Sheet and Kanban views, get a daily AI brief, and run high-touch outbound without the bloat.",
      },
      { property: "og:title", content: "Loopr - A Focused CRM for Solo Founders Running Outbound" },
      {
        property: "og:description",
        content:
          "Track leads with Sheet and Kanban views, a daily AI brief, and signal scores. High-touch outbound without the bloat.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://loopr-io.vercel.app/#organization",
              name: "Loopr",
              url: "https://loopr-io.vercel.app",
              logo: "https://loopr-io.vercel.app/Loopr.png",
              sameAs: [
                "https://x.com/m_tanveerabbas",
                "https://github.com/muhammadtanveerabbas",
                "https://linkedin.com/in/muhammadtanveerabbas",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://loopr-io.vercel.app/#website",
              url: "https://loopr-io.vercel.app",
              name: "Loopr",
              publisher: { "@id": "https://loopr-io.vercel.app/#organization" },
              inLanguage: "en-US",
            },
            {
              "@type": "WebPage",
              "@id": "https://loopr-io.vercel.app/#webpage",
              url: "https://loopr-io.vercel.app",
              name: "Loopr - A Focused CRM for Solo Founders Running Outbound",
              description:
                "Loopr is a lightweight CRM for solo founders. Track leads in Sheet and Kanban views, get a daily AI brief, and run high-touch outbound without the bloat.",
              inLanguage: "en-US",
              isPartOf: { "@id": "https://loopr-io.vercel.app/#website" },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: "https://loopr-io.vercel.app/og-image.png",
                width: 1200,
                height: 630,
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Landing,
});

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.15 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Landing() {
  const { user, loading } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (!loading && user && import.meta.env.VITE_AUTH_ENABLED !== "false") {
      nav({ to: "/dashboard" });
    }
  }, [user, loading, nav]);

  return (
    <main className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <Hero />
      <Features />
      <ChartShowcase />
      <Workflow_ />
      <Comparison />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

/* ============================== HEADER ============================== */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    openRef.current?.focus();
  };
  const links = [
    { href: "#features", label: "Features", icon: Layout },
    { href: "#workflow", label: "Workflow", icon: Workflow },
    { href: "#pricing", label: "Pricing", icon: TrendingUp },
    { href: "#faq", label: "FAQ", icon: ChevronDown },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const menu = menuRef.current;
      if (!menu) return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-brand-yellow border-b-3 border-black">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <BrandLockup size={40} />
        <nav className="hidden md:flex items-center gap-7 text-sm font-bold" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-foreground/80 hover:text-foreground hover:underline underline-offset-4 decoration-[3px] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Link
          to="/auth"
          className="hidden md:inline-flex brutal-btn px-4 py-2 text-xs items-center gap-2 min-h-11"
        >
          Sign in <ArrowRight className="h-4 w-4" />
        </Link>
        <button
          type="button"
          className="md:hidden w-11 h-11 flex items-center justify-center bg-brand-white border-[2.5px] border-black rounded-xl shadow-hard-3"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="landing-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <button
            type="button"
            className="absolute inset-0 w-full bg-black/50"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <aside
            ref={menuRef}
            id="landing-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute top-3 right-3 w-[min(17rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] bg-brand-yellow border-3 border-black rounded-2xl shadow-hard-6 flex flex-col animate-slide-up"
          >
            <div className="flex items-center justify-between h-14 px-3 border-b-3 border-black">
              <BrandLockup size={36} />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={closeMenu}
                className="w-11 h-11 flex items-center justify-center bg-brand-white border-[2.5px] border-black rounded-xl shadow-hard-3"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>
            <nav className="flex-1 px-3 py-3 overflow-y-auto" aria-label="Mobile">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-extrabold text-foreground/80 border-b-2 border-black/10 last:border-0"
                >
                  <span className="w-9 h-9 flex items-center justify-center bg-brand-white border-2 border-black rounded-lg shrink-0 shadow-hard-2">
                    <l.icon className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="p-4 border-t-3 border-black">
              <Link
                to="/auth"
                onClick={closeMenu}
                className="brutal-btn w-full py-3 text-sm inline-flex items-center justify-center gap-2 min-h-11"
              >
                Sign in <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}

/* ============================== HERO ============================== */

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20 relative">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 animate-fade-up text-center lg:text-left">
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl font-extrabold text-sm select-none"
            style={{
              background: "var(--brand-orange)",
              border: "2.5px solid var(--brand-black)",
              boxShadow: "0 6px 0 var(--brand-black)",
              color: "var(--brand-black)",
            }}
          >
            <span
              className="flex items-center justify-center w-6 h-6 rounded-lg shrink-0"
              style={{
                background: "rgba(0,0,0,0.18)",
                border: "1.5px solid rgba(0,0,0,0.2)",
                boxShadow: "0 2px 0 rgba(0,0,0,0.25)",
              }}
              aria-hidden
            >
              <Rocket className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
            </span>
            Built for solo founders
          </div>
          <h1 className="mt-7 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]">
            A focused CRM
            <br />
            <span className="inline-block bg-brand-orange text-black px-5 py-4 -rotate-1 border-3 border-black mt-2 shadow-hard-6">
              that thinks with you.
            </span>
          </h1>
          <p className="mt-7 text-base sm:text-lg font-bold text-foreground/80 max-w-xl mx-auto">
            Sheet, Kanban, and AI brief. Track high-touch outbound without bloat or mass spam.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/auth"
              className="brutal-btn px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2 min-w-[9.5rem] sm:min-w-0"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="brutal-btn-secondary px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2 min-w-[9.5rem] sm:min-w-0"
            >
              See how it works
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 min-w-0">
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}

function HeroPreview() {
  const stats = [
    {
      label: "Pipeline value",
      value: "$84,200",
      trend: "Up 12% vs last month",
      bg: "brutal-card-orange",
      Icon: DollarSign,
    },
    {
      label: "Active leads",
      value: "47",
      trend: "9 new this week",
      bg: "brutal-card-yellow",
      Icon: Users,
    },
    {
      label: "Reply rate",
      value: "68%",
      trend: "5 pts vs last week",
      bg: "brutal-card-pink",
      Icon: MessageSquare,
    },
  ];

  return (
    <div>
      <div className="pb-3 mb-4 border-b-2 border-black">
        <span className="text-xs font-extrabold text-foreground/60">Today's pipeline</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`${s.bg} p-4 flex items-center gap-4 sm:block`}>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 flex items-center justify-center rounded-lg border-2 border-black shrink-0"
                  style={{ background: "rgba(0,0,0,0.12)" }}
                >
                  <s.Icon className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-[11px] font-extrabold opacity-80 leading-tight">
                  {s.label}
                </span>
              </div>
              <div className="mt-2 text-2xl sm:text-3xl font-extrabold leading-none tracking-tight tabular-nums">
                {s.value}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-80 shrink-0 sm:mt-3">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
              <span>{s.trend}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 brutal-card-yellow p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-extrabold">Deals closed by month</span>
          <span className="flex items-center gap-1.5 text-[11px] font-bold text-foreground/60">
            <span className="w-2.5 h-2.5 bg-brand-orange border border-black" aria-hidden />
            This month
          </span>
        </div>
        <MiniBars />
      </div>
    </div>
  );
}

function MiniBars() {
  const data = [40, 65, 50, 80, 70, 95, 85, 100, 75, 90, 110, 120];
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const niceMax = Math.ceil(Math.max(...data) / 20) * 20;
  const currentMonth = new Date().getMonth();

  return (
    <div>
      <div className="relative h-28 sm:h-32 flex items-end gap-1.5 px-1">
        {data.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <div
              className="w-full border-2 border-black"
              style={{
                height: `${(h / niceMax) * 100}%`,
                background: i === currentMonth ? "var(--brand-orange)" : "var(--brand-pink)",
                borderRadius: "6px 6px 0 0",
                boxShadow: "0 3px 0 var(--brand-black)",
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 mt-1.5 px-1">
        {months.map((m, mi) => (
          <div
            key={`${m}-${mi}`}
            className="flex-1 text-center text-[10px] font-extrabold text-foreground/60 tabular-nums"
          >
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================== FEATURES ============================== */

function Features() {
  const items = [
    {
      icon: Layout,
      title: "Sheet & Kanban",
      desc: "Two views of one pipeline. Edit in place. Drag to advance in Pipeline view.",
      color: "var(--brand-orange)",
    },
    {
      icon: Brain,
      title: "AI that earns its place",
      desc: "Daily briefing, ICP scoring, reply analysis. Only when it saves real time.",
      color: "var(--brand-pink)",
    },
    {
      icon: Target,
      title: "Signal Score",
      desc: "Every lead gets a 0–100 score. See who's hot, who's cold, who's at risk.",
      color: "var(--brand-yellow)",
    },
    {
      icon: Mail,
      title: "Reply analyzer",
      desc: "Paste any reply: get sentiment, intent, and a suggested next move.",
      color: "var(--brand-orange)",
    },
    {
      icon: Shield,
      title: "Yours alone",
      desc: "Single-tenant data. Your leads stay yours. Export anytime as CSV.",
      color: "var(--brand-pink)",
    },
    {
      icon: Clock,
      title: "Calm by design",
      desc: "No notifications, no streaks. Open it when you choose to.",
      color: "var(--brand-yellow)",
    },
  ];
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-14 sm:py-20 lg:py-24">
      <SectionHeader
        eyebrow="Features"
        title="Built for focus, not for everything"
        sub="Six tools that respect your time and earn their place on the screen."
      />
      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06}>
            <div className="brutal-card p-6 h-full hover:translate-y-0.75 transition-transform">
              <div
                className="w-12 h-12 mb-4 border-[2.5px] border-black rounded-xl flex items-center justify-center"
                style={{ background: f.color, boxShadow: "0 3px 0 var(--brand-black)" }}
              >
                <f.icon className="h-5 w-5 text-black" strokeWidth={2.5} />
              </div>
              <h3 className="font-extrabold text-foreground text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-foreground/70 font-medium">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================== CHART SHOWCASE ============================== */

function ChartShowcase() {
  const stages = [
    { name: "New", count: 42, color: "var(--brand-yellow)" },
    { name: "Contacted", count: 31, color: "var(--brand-orange)" },
    { name: "Replied", count: 18, color: "var(--brand-pink)" },
    { name: "Meeting", count: 9, color: "var(--success)" },
    { name: "Won", count: 5, color: "var(--brand-orange)" },
  ];
  const max = Math.max(...stages.map((s) => s.count));
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 lg:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Visual pipeline"
            title="Watch your pipeline breathe"
            sub="Stage breakdown, reply rate, and at-risk alerts pulled from your real pipeline data."
          />
          <ul className="mt-8 space-y-3">
            {[
              "Stage-by-stage breakdown",
              "Reply rate from your logged touches",
              "Signal scores on every lead",
              "At-risk alerts when leads go quiet",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-foreground font-semibold">
                <div className="w-6 h-6 mt-0.5 shrink-0 bg-success border-2 border-black rounded-full flex items-center justify-center shadow-hard-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-black" strokeWidth={3} />
                </div>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          ref={ref}
          className={`brutal-card p-5 sm:p-7 transition-[opacity,transform] duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-xs font-extrabold text-foreground/60">Pipeline by stage</div>
              <div className="text-xl font-extrabold text-foreground">Example stages</div>
            </div>
            <div className="w-10 h-10 bg-brand-orange border-[2.5px] border-black rounded-xl flex items-center justify-center shrink-0 shadow-hard-3">
              <BarChart3 className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
          </div>

          {/* Bar chart */}
          <div className="relative h-44 sm:h-56 flex items-end gap-1.5 px-1">
            {stages.map((s, i) => (
              <div key={s.name} className="flex-1 flex flex-col items-center justify-end h-full">
                <div
                  className="w-full border-[2.5px] border-black animate-bar-grow"
                  style={{
                    height: `${(s.count / max) * 100}%`,
                    background: s.color,
                    animationDelay: `${i * 0.12}s`,
                    borderRadius: "6px 6px 0 0",
                    boxShadow: "0 3px 0 var(--brand-black)",
                  }}
                />
              </div>
            ))}
          </div>

          {/* X-axis labels */}
          <div className="flex gap-1.5 mt-1.5 px-1">
            {stages.map((s) => (
              <div
                key={s.name}
                className="flex-1 text-center text-[11px] font-extrabold text-foreground leading-tight"
              >
                {s.name}
              </div>
            ))}
          </div>

          {/* Donut row */}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            <Donut label="Convert" value={28} sample />
            <Donut label="Reply" value={42} sample />
            <Donut label="Win" value={18} sample />
          </div>
          <p className="mt-4 text-center text-[11px] font-bold text-foreground/60">
            Illustrative sample data
          </p>
        </div>
      </div>
    </section>
  );
}

function Donut({ label, value, sample }: { label: string; value: number; sample?: boolean }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="brutal-card-yellow p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
      <svg
        width="44"
        height="44"
        viewBox="0 0 56 56"
        className="-rotate-90 shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="28"
          cy="28"
          r={r}
          stroke="var(--brand-black)"
          strokeOpacity="0.15"
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="28"
          cy="28"
          r={r}
          stroke="var(--brand-black)"
          className="transition-[opacity,transform] duration-1000"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="text-left min-w-0">
        <div className="text-base sm:text-lg font-extrabold text-black leading-none">
          {sample ? "-" : `${value}%`}
        </div>
        <div className="text-[11px] font-bold text-black/70 mt-1 truncate">{label}</div>
      </div>
    </div>
  );
}

/* ============================== WORKFLOW ============================== */

function Workflow_() {
  const steps = [
    { icon: Workflow, title: "Add a lead", desc: "Paste a name, company, niche. We do the rest." },
    {
      icon: Sparkles,
      title: "Track touches",
      desc: "Log emails, calls, meetings. Tag replies to capture sentiment.",
    },
    {
      icon: Brain,
      title: "Get the brief",
      desc: "Each morning, AI surfaces who to follow up with and why.",
    },
    {
      icon: TrendingUp,
      title: "Close calmly",
      desc: "Move deals through stages with drag-and-drop in Pipeline view.",
    },
  ];
  const colors = ["brutal-card-yellow", "brutal-card-orange", "brutal-card-pink", "brutal-card"];
  return (
    <section id="workflow" className="max-w-6xl mx-auto px-6 py-14 sm:py-20 lg:py-24">
      <SectionHeader
        eyebrow="Workflow"
        title="From cold lead to closed deal"
        sub="Four steps. No setup wizards, no certification programs."
      />
      <div className="mt-14 grid md:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div
              className={`${colors[i]} p-6 h-full relative hover:translate-y-0.75 transition-transform`}
            >
              <div
                className="absolute -top-4 -right-4 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-extrabold text-base border-[2.5px] border-black"
                style={{ boxShadow: "0 3px 0 var(--brand-orange)" }}
              >
                {i + 1}
              </div>
              <div className="w-12 h-12 mb-4 bg-white border-[2.5px] border-black rounded-xl flex items-center justify-center shadow-hard-3">
                <s.icon className="h-5 w-5 text-black" strokeWidth={2.5} />
              </div>
              <h3 className="font-extrabold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm font-medium opacity-80">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================== COMPARISON TABLE ============================== */

function Comparison() {
  const rows: {
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
    loopr: boolean | string;
    hubspot: boolean | string;
    sheets: boolean | string;
  }[] = [
    { label: "Setup time", icon: Timer, loopr: "Under 1 min", hubspot: "Hours", sheets: "Manual" },
    { label: "AI daily briefing", icon: Bot, loopr: true, hubspot: false, sheets: false },
    { label: "Signal score (0-100)", icon: Gauge, loopr: true, hubspot: "Add-on", sheets: false },
    {
      label: "Reply analyzer",
      icon: MailSearch,
      loopr: true,
      hubspot: "Enterprise",
      sheets: false,
    },
    { label: "Sheet and Kanban views", icon: Columns2, loopr: true, hubspot: true, sheets: false },
    { label: "Per-seat pricing", icon: CreditCard, loopr: false, hubspot: true, sheets: false },
    { label: "Bloat and nags", icon: BellOff, loopr: false, hubspot: true, sheets: false },
    { label: "Export your data", icon: Download, loopr: true, hubspot: "Limited", sheets: true },
    { label: "Built for solo ops", icon: UserCheck, loopr: true, hubspot: false, sheets: false },
  ];

  const Cell = ({ v, accent }: { v: boolean | string; accent?: boolean }) => {
    if (typeof v === "boolean") {
      return (
        <>
          <span className="sr-only">{v ? "Yes" : "No"}</span>
          {v ? (
            <div
              className={`mx-auto w-8 h-8 ${accent ? "bg-success" : "bg-white"} border-[2.5px] border-black rounded-lg flex items-center justify-center shadow-hard-3`}
            >
              <CheckGlyph className="h-4 w-4 text-black" />
            </div>
          ) : (
            <div className="mx-auto w-8 h-8 bg-white border-[2.5px] border-black rounded-lg flex items-center justify-center shadow-hard-3">
              <CrossGlyph className="h-4 w-4 text-black" />
            </div>
          )}
        </>
      );
    }
    return (
      <div
        className={`text-xs font-extrabold leading-tight ${accent ? "text-black" : "text-foreground/80"}`}
      >
        {v}
      </div>
    );
  };

  const competitors = [
    { key: "hubspot" as const, label: "HubSpot", sub: "Big CRM" },
    { key: "sheets" as const, label: "Spreadsheets", sub: "DIY" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
      <SectionHeader
        eyebrow="Compare"
        title="Loopr vs the usual suspects"
        sub="Same job, different philosophy. Competitor rows are approximate, verify before you switch."
      />
      <Reveal>
        {/* ── Desktop table (md+) ── */}
        <div className="hidden md:block mt-12 brutal-card p-0 overflow-hidden">
          <table className="w-full text-center">
            <thead>
              <tr className="border-b-3 border-black">
                <th className="text-left px-5 py-6 text-xs font-extrabold text-foreground/60 w-[25%]">
                  <div className="flex flex-col items-start gap-2">
                    <div className="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center bg-white shadow-hard-3">
                      <LayoutList className="h-5 w-5 text-foreground" strokeWidth={2} />
                    </div>
                    <span>Feature</span>
                  </div>
                </th>
                <th className="px-5 py-6 bg-brand-orange border-l-3 border-r-3 border-black w-[25%]">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="w-10 h-10 rounded-xl border-2 border-white/40 flex items-center justify-center"
                      style={{
                        background: "rgba(0,0,0,0.18)",
                        boxShadow: "0 3px 0 rgba(0,0,0,0.3)",
                      }}
                    >
                      <LoopMark size={22} className="text-white" />
                    </div>
                    <div>
                      <div className="text-black font-extrabold text-base leading-tight">Loopr</div>
                      <div className="text-[11px] font-bold text-white/75 mt-0.5">Focused CRM</div>
                    </div>
                  </div>
                </th>
                <th className="px-5 py-6 w-[25%]">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center bg-white shadow-hard-3">
                      <Building2 className="h-5 w-5 text-foreground" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-foreground leading-tight">
                        HubSpot
                      </div>
                      <div className="text-[11px] font-bold text-foreground/50 mt-0.5">Big CRM</div>
                    </div>
                  </div>
                </th>
                <th className="px-5 py-6 border-l-3 border-black w-[25%]">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center bg-white shadow-hard-3">
                      <Table className="h-5 w-5 text-foreground" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-foreground leading-tight">
                        Spreadsheets
                      </div>
                      <div className="text-[11px] font-bold text-foreground/50 mt-0.5">DIY</div>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const Icon = r.icon;
                return (
                  <tr
                    key={r.label}
                    className={`${i !== rows.length - 1 ? "border-b-2 border-black/10" : ""} ${i % 2 === 0 ? "" : "bg-foreground/[0.015]"}`}
                  >
                    <td className="text-left px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg border-2 border-black flex items-center justify-center shrink-0"
                          style={{
                            background: "var(--brand-yellow)",
                            boxShadow: "0 2px 0 var(--brand-black)",
                          }}
                        >
                          <Icon className="h-4 w-4 text-foreground" strokeWidth={2.5} />
                        </div>
                        <span className="text-sm font-bold text-foreground">{r.label}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 bg-brand-yellow/30 border-l-3 border-r-3 border-black">
                      <Cell v={r.loopr} accent />
                    </td>
                    <td className="px-6 py-4">
                      <Cell v={r.hubspot} />
                    </td>
                    <td className="px-6 py-4 border-l-3 border-black">
                      <Cell v={r.sheets} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ── Mobile cards (< md) ── */}
        <div className="md:hidden mt-10 space-y-5">
          {/* Loopr card */}
          <div className="brutal-card p-0 overflow-hidden">
            <div className="bg-brand-orange px-5 py-4 flex items-center justify-between">
              <div>
                <div className="text-black font-extrabold text-lg leading-tight">Loopr</div>
                <div className="text-[11px] font-bold text-white/80">Focused CRM</div>
              </div>
              <span className="text-xs font-extrabold bg-white/20 text-white px-2.5 py-1 rounded-md border border-white/30">
                That is us
              </span>
            </div>
            <div className="bg-brand-yellow/30 divide-y divide-black/10">
              {rows.map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.label} className="flex items-center justify-between px-4 py-3 gap-3">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <div
                        className="w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center shrink-0 shadow-hard-2"
                        style={{ background: "var(--brand-yellow)" }}
                      >
                        <Icon className="h-3.5 w-3.5 text-foreground" strokeWidth={2.5} />
                      </div>
                      <span className="text-sm font-bold text-foreground truncate">{r.label}</span>
                    </div>
                    <Cell v={r.loopr} accent />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Competitor cards */}
          {competitors.map((c) => (
            <div key={c.key} className="brutal-card p-0 overflow-hidden">
              <div className="bg-foreground/5 border-b-3 border-black px-5 py-4">
                <div className="font-extrabold text-base text-foreground">{c.label}</div>
                <div className="text-[11px] font-bold text-foreground/50 mt-0.5">{c.sub}</div>
              </div>
              <div className="divide-y divide-black/10">
                {rows.map((r) => {
                  const Icon = r.icon;
                  return (
                    <div
                      key={r.label}
                      className="flex items-center justify-between px-4 py-3 gap-3"
                    >
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <div
                          className="w-7 h-7 rounded-lg border-2 border-black/30 flex items-center justify-center shrink-0"
                          style={{ background: "var(--background)" }}
                        >
                          <Icon className="h-3.5 w-3.5 text-foreground/60" strokeWidth={2} />
                        </div>
                        <span className="text-sm font-semibold text-foreground/70 truncate">
                          {r.label}
                        </span>
                      </div>
                      <Cell v={r[c.key]} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ============================== PRICING ============================== */

function Pricing() {
  const tiers = [
    {
      name: "Solo",
      price: "$0",
      period: "free tier",
      features: [
        "Sheet + Kanban pipeline",
        "Daily AI brief",
        "Signal scoring",
        "Reply analyzer",
        "CSV import",
      ],
      cta: "Get started",
      highlight: false,
      bg: "brutal-card",
      comingSoon: false,
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      features: ["Everything in Solo", "Email templates & drafts", "Priority support"],
      cta: "Coming Soon",
      highlight: true,
      bg: "brutal-card-orange",
      comingSoon: true,
    },
    {
      name: "Studio",
      price: "$49",
      period: "/month",
      features: ["Everything in Pro", "AI weekly recap", "Higher lead limits"],
      cta: "Coming Soon",
      highlight: false,
      bg: "brutal-card-yellow",
      comingSoon: true,
    },
  ];
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-14 sm:py-20 lg:py-24">
      <SectionHeader
        eyebrow="Pricing"
        title="Pay for what you use"
        sub="No seats, no per-contact fees, no surprise bills."
      />
      <div className="mt-14 grid md:grid-cols-3 gap-6 items-stretch">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <div
              className={`${t.bg} p-7 h-full flex flex-col relative ${t.highlight ? "md:scale-105" : ""}`}
            >
              {t.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 brutal-badge bg-black">
                  Most popular
                </div>
              )}
              <div className="text-xs font-extrabold opacity-80">{t.name}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold">{t.price}</span>
                <span className="text-sm font-bold opacity-80">{t.period}</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={3} />
                    {f}
                  </li>
                ))}
              </ul>
              {t.comingSoon ? (
                <div className="mt-7 block text-center px-5 py-3 text-sm brutal-btn-secondary opacity-60 cursor-not-allowed">
                  Coming Soon
                </div>
              ) : (
                <Link to="/auth" className="mt-7 block text-center px-5 py-3 text-sm brutal-btn">
                  {t.cta}
                </Link>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================== FAQ ============================== */

function FAQ() {
  const items = [
    {
      q: "Is my data really mine?",
      a: "Yes. Your leads live in your account only. Export to CSV at any time. We don't train models on your data; AI requests are sent to Groq. See their privacy policy for how they handle prompts.",
    },
    {
      q: "What does the AI actually do?",
      a: "Three things: a daily morning brief, a reply analyzer (sentiment + intent), and ICP-based lead scoring. No spam generators.",
    },
    {
      q: "Can I import from another CRM?",
      a: "CSV import is available on the Solo plan today. Map columns from HubSpot, Pipedrive, or any spreadsheet export.",
    },
    {
      q: "Why no team plan?",
      a: "Loopr is built for one person who runs their own outbound. We may add small-team features later, never enterprise.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="max-w-3xl mx-auto px-6 py-14 sm:py-20 lg:py-24">
      <SectionHeader eyebrow="FAQ" title="Questions, answered honestly" />
      <div className="mt-14 flex flex-col gap-4">
        {items.map((it, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          return (
            <div key={it.q} className="brutal-card overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-6 py-2 text-left"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="font-extrabold text-foreground text-base">{it.q}</span>
                <div
                  className={`w-8 h-8 bg-brand-yellow border-2 border-black rounded-lg flex items-center justify-center transition-transform ${isOpen ? "rotate-180" : ""} shadow-hard-2`}
                >
                  <ChevronDown className="h-4 w-4 text-black" strokeWidth={3} />
                </div>
              </button>
              <div
                id={panelId}
                aria-hidden={!isOpen}
                className={`grid transition-[opacity,transform] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm text-foreground/80 font-medium leading-relaxed border-t-2 border-black/10 pt-4">
                    {it.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================== CTA ============================== */

function CTA() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="brutal-card-orange p-8 sm:p-12 md:p-16 text-center relative overflow-hidden">
        {/* Sticker decorations hidden on very small screens so they don't overlap text */}
        <div
          aria-hidden
          className="hidden xs:block absolute top-4 sm:top-6 left-4 sm:left-6 brutal-card-yellow px-2.5 py-1 text-[11px] sm:text-xs font-extrabold -rotate-6"
        >
          Free tier
        </div>
        <div
          aria-hidden
          className="hidden xs:block absolute bottom-4 sm:bottom-6 right-4 sm:right-6 brutal-card-pink px-2.5 py-1 text-[11px] sm:text-xs font-extrabold rotate-[5deg]"
        >
          No card
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Ready to track calmly?
        </h2>
        <p className="mt-3 sm:mt-4 text-base sm:text-lg font-bold opacity-90 max-w-xl mx-auto px-2">
          Free to start. Bring your leads in with a CSV import.
        </p>
        <Link
          to="/auth"
          className="mt-6 sm:mt-8 inline-flex items-center gap-2 brutal-btn-secondary px-6 sm:px-8 py-2 text-sm sm:text-base"
        >
          Get started free <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </Link>
      </div>
    </section>
  );
}

/* ============================== FOOTER ============================== */

function Footer() {
  const cols = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features", icon: Layout },
        { label: "Pricing", href: "#pricing", icon: TrendingUp },
        { label: "Workflow", href: "#workflow", icon: Workflow },
        { label: "FAQ", href: "#faq", icon: ChevronDown },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy", icon: Shield },
        { label: "Terms", href: "/terms", icon: CheckCircle2 },
        { label: "Security", href: "/security", icon: Shield },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Twitter / X", href: "https://x.com/m_tanveerabbas", icon: Twitter },
        { label: "GitHub", href: "https://github.com/muhammadtanveerabbas", icon: Github },
        { label: "LinkedIn", href: "https://linkedin.com/in/muhammadtanveerabbas", icon: Linkedin },
      ],
    },
  ];

  const highlights = [
    { icon: Brain, label: "AI Daily Briefing" },
    { icon: Target, label: "Signal Scoring" },
    { icon: BarChart3, label: "Pipeline Analytics" },
    { icon: Shield, label: "Your Data, Yours" },
    { icon: Clock, label: "Calm by Design" },
    { icon: Sparkles, label: "Reply Analyzer" },
  ];

  return (
    <footer className="bg-brand-yellow border-t-3 border-black mt-10">
      {/* ── Row 1: Brand + Nav cols ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14 pb-10">
        {/* Brand block full width on mobile, 2/5 on desktop */}
        <div className="mb-10 md:hidden">
          <div className="flex items-center gap-3">
            <LoopMark size={44} />
            <div className="leading-none">
              <div className="font-extrabold text-2xl text-foreground">Loopr</div>
              <div className="text-[11px] font-bold text-foreground/70 mt-1">Focused CRM</div>
            </div>
          </div>
          <p className="mt-4 text-sm font-semibold text-foreground/80 max-w-sm">
            A focused CRM for solo founders running high-touch outbound. Just deals.
          </p>
          <div className="mt-4 flex items-center gap-3">
            {[
              { Icon: Twitter, href: "https://x.com/m_tanveerabbas", label: "Twitter" },
              { Icon: Github, href: "https://github.com/muhammadtanveerabbas", label: "GitHub" },
              {
                Icon: Linkedin,
                href: "https://linkedin.com/in/muhammadtanveerabbas",
                label: "LinkedIn",
              },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-11 h-11 bg-white border-[2.5px] border-black rounded-xl flex items-center justify-center hover:translate-y-0.5 transition-transform shadow-hard-4"
              >
                <Icon className="h-4 w-4 text-black" strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Nav cols 3-col grid on mobile, 5-col on desktop */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-6 md:gap-10">
          {/* Brand col desktop only */}
          <div className="hidden md:block md:col-span-2">
            <div className="flex items-center gap-3">
              <LoopMark size={48} />
              <div className="leading-none">
                <div className="font-extrabold text-2xl text-foreground">Loopr</div>
                <div className="text-[11px] font-bold text-foreground/70 mt-1">Focused CRM</div>
              </div>
            </div>
            <p className="mt-5 text-sm font-semibold text-foreground/80 max-w-xs">
              A focused CRM for solo founders running high-touch outbound. Just deals.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Twitter, href: "https://x.com/m_tanveerabbas", label: "Twitter" },
                { Icon: Github, href: "https://github.com/muhammadtanveerabbas", label: "GitHub" },
                {
                  Icon: Linkedin,
                  href: "https://linkedin.com/in/muhammadtanveerabbas",
                  label: "LinkedIn",
                },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 bg-white border-[2.5px] border-black rounded-xl flex items-center justify-center hover:translate-y-0.5 transition-transform shadow-hard-4"
                >
                  <Icon className="h-4 w-4 text-black" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] sm:text-xs font-extrabold text-foreground mb-3 sm:mb-4">
                {col.title}
              </div>
              <ul className="space-y-2 sm:space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 decoration-2 min-h-[36px] sm:min-h-0"
                    >
                      <l.icon
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 opacity-70"
                        strokeWidth={2.5}
                      />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Row 2: Feature highlights strip ── */}
      <div className="border-t-3 border-black bg-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap md:justify-center gap-3 md:gap-6">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-7 h-7 bg-white border-2 border-black rounded-lg flex items-center justify-center shrink-0 shadow-hard-2">
                  <Icon className="h-3.5 w-3.5 text-black" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs font-extrabold text-foreground/80 leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 3: Copyright bar ── */}
      <div className="border-t-3 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground/80">
              <LoopMark size={18} />© {CURRENT_YEAR} Loopr. All rights reserved.
            </div>
            <div className="text-xs font-bold text-foreground/80 flex items-center gap-1.5">
              Crafted with <Heart className="h-3.5 w-3.5 text-brand-orange fill-brand-orange" /> by{" "}
              <a
                href="https://muhammadtanveerabbas.vercel.app"
                className="font-extrabold text-foreground hover:underline underline-offset-4"
              >
                Tanveer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================== HELPERS ============================== */

/* The comparison grid renders these marks dozens of times. These two
   compact SVGs match lucide's CircleCheck and X at stroke width 3, without
   repeating the full icon wrapper in the server-rendered HTML. */
function CheckGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CrossGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : ""}>
      <div className="brutal-badge bg-black">{eyebrow}</div>
      <h2 className="mt-5 text-3xl md:text-5xl font-extrabold text-foreground tracking-tight">
        {title}
      </h2>
      {sub && <p className="mt-3 text-base font-semibold text-foreground/70">{sub}</p>}
    </div>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
