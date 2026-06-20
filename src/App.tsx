import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  ScanLine,
  Mic,
  ChevronDown,
} from "lucide-react";
import garnishiiLogo from "../WhatsApp Image 2026-06-17 at 18.50.32 (1).jpeg";

/* ---------------------------------------------------------
   Hook: animated count-up, triggered once when in view
--------------------------------------------------------- */
function useCountUp(target: number, durationMs = 1100, start = false) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, durationMs]);

  return value;
}

/* ---------------------------------------------------------
   Hook: reveal element on scroll into view
--------------------------------------------------------- */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

/* ---------------------------------------------------------
   Signature element: the live score ring that draws itself
   in on load. This is the one thing only Garnishii has —
   the score going from 0 -> 68 is the entire pitch.
--------------------------------------------------------- */
function ScoreRing() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 350);
    return () => clearTimeout(t);
  }, []);

  const target = 68;
  const value = useCountUp(target, 1400, mounted);
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const progress = mounted ? value / 100 : 0;
  const offset = circumference - progress * circumference;

  return (
    <div className="relative h-56 w-56 shrink-0">
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#23232C"
          strokeWidth="10"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#6FA644"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-sans text-5xl font-semibold tabular-nums text-garnishii-cream">
          {value}
        </span>
        <span className="mt-1 text-xs uppercase tracking-[0.18em] text-garnishii-muted">
          ATS score
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Reusable stat card with count-up, used in the stat strip
--------------------------------------------------------- */
function StatCard({
  value,
  suffix,
  label,
  inView,
  delayMs = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  inView: boolean;
  delayMs?: number;
}) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setArmed(true), delayMs);
    return () => clearTimeout(t);
  }, [inView, delayMs]);
  const count = useCountUp(value, 1100, armed);

  return (
    <div className="liquid-glass flex min-w-[160px] flex-1 flex-col items-start rounded-2xl px-6 py-5">
      <span className="font-sans text-3xl font-semibold tabular-nums text-garnishii-cream">
        {count}
        {suffix}
      </span>
      <span className="mt-1 text-xs uppercase tracking-[0.14em] text-garnishii-muted">
        {label}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------
   Scroll-reveal wrapper
--------------------------------------------------------- */
function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------
   Main App
--------------------------------------------------------- */
export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const statStrip = useInView<HTMLDivElement>();

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-garnishii-bg font-sans text-garnishii-cream antialiased">
      {/* Animated background — layered motion, no video file needed */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-garnishii-bg">
        <div className="absolute -left-40 top-[-15%] h-[520px] w-[520px] animate-slow-drift rounded-full bg-garnishii-green/[0.14] blur-[120px]" />
        <div
          className="absolute right-[-15%] top-[20%] h-[440px] w-[440px] animate-slow-drift rounded-full bg-garnishii-green/[0.08] blur-[130px]"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute left-[20%] bottom-[-20%] h-[400px] w-[400px] animate-slow-drift rounded-full bg-garnishii-green/[0.06] blur-[140px]"
          style={{ animationDelay: "6s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #EFEDE7 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-garnishii-bg" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed inset-x-0 top-0 z-30 flex justify-center px-4 pt-6 sm:pt-8">
        <div
          className={`liquid-glass flex w-fit items-center gap-4 rounded-full px-3 py-2 transition-colors duration-300 sm:gap-5 sm:px-4 sm:py-2.5 ${
            navSolid ? "bg-garnishii-bg/60" : ""
          }`}
        >
          <div className="flex items-center gap-2.5 pl-1.5">
            <img
              src={garnishiiLogo}
              alt="Garnishii logo"
              className="h-9 w-9 shrink-0 rounded-full object-contain sm:h-10 sm:w-10"
            />
            <span className="text-base font-medium tracking-tight sm:text-lg">
              Garnishii
            </span>
          </div>

          <button className="liquid-glass whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-garnishii-cream transition-colors hover:text-garnishii-green sm:px-6 sm:py-3 sm:text-base">
            Join the waitlist
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-28 text-center">
        <span className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-garnishii-muted">
          Built for Indian freshers
        </span>

        <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Stop applying blind.
          <br />
          <span className="text-garnishii-green">Start getting hired.</span>
        </h1>

        <p className="mt-6 max-w-md text-base text-garnishii-muted">
          One score. One verified feed. One prep plan. Everything between a
          rejection and an offer letter, in one place.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button className="liquid-glass group flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-garnishii-cream transition-colors hover:text-garnishii-green">
            Join the waitlist
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
          <span className="text-xs text-garnishii-muted">
            240+ freshers already in
          </span>
        </div>

        {/* Signature element: the score ring, the entire thesis of the product */}
        <div className="mt-16 flex flex-col items-center">
          <ScoreRing />
          <p className="mt-4 max-w-xs text-sm text-garnishii-muted">
            <span className="text-garnishii-cream">68/100.</span> Three fixes
            stand between this resume and an interview call.
          </p>
        </div>

        <ChevronDown
          size={20}
          className="absolute bottom-8 animate-soft-bounce text-garnishii-muted"
        />
      </header>

      {/* STAT STRIP */}
      <section className="relative z-10 px-6 py-20" ref={statStrip.ref}>
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
          <StatCard
            value={75}
            suffix="%"
            label="Resumes rejected by ATS"
            inView={statStrip.inView}
          />
          <StatCard
            value={33}
            suffix="%"
            label="Job listings are fake"
            inView={statStrip.inView}
            delayMs={150}
          />
          <StatCard
            value={45}
            suffix=" days"
            label="Average fresher job search"
            inView={statStrip.inView}
            delayMs={300}
          />
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="relative z-10 px-6 py-16">
        <Reveal className="mx-auto mb-14 max-w-lg text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Three problems. One pipeline.
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          <Reveal>
            <div className="liquid-glass h-full rounded-2xl p-7">
              <ScanLine className="mb-5 text-garnishii-green" size={22} />
              <h3 className="mb-2 text-lg font-medium">Scanner</h3>
              <p className="text-sm leading-relaxed text-garnishii-muted">
                Every issue is visible for free. Pro only removes the manual
                work of fixing it.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:[transition-delay:120ms]">
            <div className="liquid-glass h-full rounded-2xl p-7">
              <ShieldCheck className="mb-5 text-garnishii-green" size={22} />
              <h3 className="mb-2 text-lg font-medium">Verified jobs</h3>
              <p className="text-sm leading-relaxed text-garnishii-muted">
                Checked for company identity and active hiring — before you
                spend a single application on it.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:[transition-delay:240ms]">
            <div className="liquid-glass h-full rounded-2xl p-7">
              <Mic className="mb-5 text-garnishii-green" size={22} />
              <h3 className="mb-2 text-lg font-medium">Interview prep</h3>
              <p className="text-sm leading-relaxed text-garnishii-muted">
                Company-specific questions, ranked by how often they're
                actually asked.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER CTA */}
      <footer className="relative z-10 px-6 py-24 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
            Your next interview is closer than you think.
          </h2>
          <button className="liquid-glass mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-garnishii-cream transition-colors hover:text-garnishii-green">
            Join the waitlist
            <ArrowRight size={16} />
          </button>
          <p className="mt-10 text-xs text-garnishii-muted">
            © 2026 Garnishii
          </p>
        </Reveal>
      </footer>
    </div>
  );
}