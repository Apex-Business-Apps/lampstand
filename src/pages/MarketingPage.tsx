import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  Flame,
  HeartHandshake,
  HelpCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { getProfile, saveProfile, saveAuthState, ensureGuestProfile } from "@/lib/storage";
import CandleRevealCanvas from "@/components/CandleRevealCanvas";
import LampstandCanvas from "@/components/LampstandCanvas";
import { ConsentModal } from "@/components/ConsentModal";
import { BrandAnthemPlayer } from "@/components/BrandAnthemPlayer";
import { PwaDownloadModal } from "@/components/PwaDownloadModal";

/* ════════════════════════════════════════════════════════════════════════════
 * MARKETING PAGE: LAYER STACK  (bottom → top)
 *
 *  ┌─────────────────────────────────────────────────────────────────────┐
 *  │  z-0    Bible page texture    BELOW THE VEIL: hidden, cursor-only   │
 *  │  z-10   Cross silhouette      BELOW THE VEIL: hidden, cursor-only   │
 *  │  ─────────────────────────────────────────────────────────────────  │
 *  │  z-100  CandleRevealCanvas ◄── THE VEIL (obsidian mask + glow)      │
 *  │  ─────────────────────────────────────────────────────────────────  │
 *  │  z-150  LampstandCanvas       ABOVE THE VEIL: always visible        │
 *  │  z-200  Hero text / CTAs      ABOVE THE VEIL: always visible        │
 *  │  z-200  Header (wordmark)     ABOVE THE VEIL: always visible        │
 *  │  z-200  Below-fold sections   ABOVE THE VEIL: always visible        │
 *  │  z-500  ConsentModal           ABOVE EVERYTHING (Dialog Portal→body) │
 *  │  z-500  BrandAnthemPlayer     TOPMOST: sticky bottom-left player    │
 *  └─────────────────────────────────────────────────────────────────────┘
 * ════════════════════════════════════════════════════════════════════════════ */

const highlights = [
  {
    icon: Sun,
    title: "Daily Light",
    description:
      "A fresh scripture passage and a short, grounded reflection - ready every morning in under three minutes.",
  },
  {
    icon: HeartHandshake,
    title: "Pastoral Guidance",
    description:
      "Ask anything - doubt, grief, decisions, joy. Get scripture-first answers in a warm, non-judgmental voice.",
  },
  {
    icon: PlayCircle,
    title: "Sermon Mode",
    description:
      "Turn any passage into a structured, spoken teaching for study groups, devotionals, or the drive to work.",
  },
];

const journey = [
  {
    step: "01",
    title: "Choose your tone",
    description:
      "Select contemplative, traditional, or plain-spoken. TheLampStand adapts to how you actually pray.",
  },
  {
    step: "02",
    title: "Receive daily light",
    description:
      "Start each morning with an anchored passage, a focused reflection, and an open audio player.",
  },
  {
    step: "03",
    title: "Seek when you need to",
    description:
      "Open the Burning Bush agent whenever you need pastoral clarity, study direction, or comfort in scripture.",
  },
];

export default function MarketingPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { isInstalled, isInstallable, promptInstall } = usePwaInstall();
  const [showDownloadModal, setShowDownloadModal] = React.useState(false);

  const handleInstallClick = async () => {
    if (isInstalled) {
      navigate("/app");
      return;
    }
    if (isInstallable) {
      const accepted = await promptInstall();
      if (accepted) return;
    }
    setShowDownloadModal(true);
  };

  React.useEffect(() => {
    if (!loading && user) {
      navigate("/app", { replace: true });
    }
  }, [user, loading, navigate]);

  const [heroVisible, setHeroVisible] = React.useState(true);
  React.useEffect(() => {
    const onScroll = () => setHeroVisible(window.scrollY < window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleStartGuest = (targetPath = "/app") => {
    ensureGuestProfile();
    navigate(targetPath);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] text-foreground selection:bg-[#F2A649]/30">

      {/* ── z-0: Bible page: BELOW THE VEIL, cursor-revealed only ── */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <img
          src="/images/bible_page.png"
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/35" />
      </div>

      {/* ── z-10: Cross silhouette: BELOW THE VEIL, cursor-revealed only ── */}
      <div
        className="fixed left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/images/cross_alpha.png"
          alt=""
          className="h-auto w-[560px] max-w-[80vw] object-contain opacity-90"
          draggable={false}
        />
      </div>

      {/* ── z-100: CandleRevealCanvas: THE VEIL (singleton, do not duplicate) ── */}
      <CandleRevealCanvas />

      {/* ── z-150: Lamp hero: ABOVE THE VEIL, always visible ── */}
      <div
        style={{ top: "calc(42% - 38px)" }}
        className={`pointer-events-none fixed right-0 z-[150] hidden h-screen w-1/2 -translate-y-1/2 items-center justify-center transition-opacity duration-500 lg:flex ${
          heroVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div style={{ position: "relative", marginLeft: "-4vw" }}>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-15%",
              background:
                "radial-gradient(circle, rgba(10,10,10,0.90) 25%, rgba(10,10,10,0) 70%)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
          <LampstandCanvas
            style={{
              height: "clamp(280px, 35vw, 500px)",
              width: "clamp(280px, 35vw, 500px)",
              display: "block",
              position: "relative",
              zIndex: 1,
            }}
          />
        </div>
      </div>

      {/* ── z-200: Header: ABOVE THE VEIL, always visible ── */}
      <header className="pointer-events-auto fixed left-6 right-6 top-4 z-[200] flex items-center justify-between lg:left-16 lg:right-16 lg:top-6">
        <img
          src="/images/wordmark-logo.png"
          alt="TheLampStand"
          className="h-[3.24rem] w-auto sm:h-[3.78rem]"
          draggable={false}
        />
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Button
            variant="outline"
            onClick={handleInstallClick}
            className="h-9 border-[#D97736]/50 bg-[#0a0a0a]/80 px-3 sm:px-4 text-xs sm:text-sm font-medium text-[#f5f5f5] backdrop-blur transition hover:border-[#D97736] hover:bg-[#D97736]/20 hover:text-white"
          >
            <Download className="mr-1.5 h-3.5 w-3.5 text-[#F2A649]" />
            <span>{isInstalled ? "Open App" : "Download App"}</span>
          </Button>
          <Button
            onClick={() => navigate("/auth")}
            className="h-9 border border-[#D97736]/60 bg-gradient-to-br from-[#F2A649] to-[#D97736] px-4 sm:px-5 text-sm font-semibold text-[#0a0a0a] shadow-[0_2px_12px_-2px_rgba(242,166,73,0.45)] hover:from-[#F5B560] hover:to-[#E08840]"
          >
            Log In
          </Button>
        </div>
      </header>

      {/* ── z-200: Hero typography: ABOVE THE VEIL, always visible ── */}
      <div
        className={`fixed left-0 top-1/2 z-[200] flex w-full -translate-y-1/2 items-center justify-center transition-opacity duration-500 lg:w-1/2 ${
          heroVisible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex w-full max-w-[440px] flex-col gap-5 px-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D97736]/30 bg-[#0a0a0a]/80 px-4 py-1.5 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F2A649] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F2A649]" />
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0e0e0]">
              A Catholic-friendly scripture companion
            </p>
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white drop-shadow-xl sm:text-6xl xl:text-7xl">
            Walk with <br />
            <span className="bg-gradient-to-br from-[#F2A649] to-[#D97736] bg-clip-text pr-4 italic text-transparent">
              the Light.
            </span>
          </h1>

          <p className="mx-auto max-w-[320px] font-body text-base font-medium leading-relaxed text-[#a0a0a0] drop-shadow-md sm:text-[17px]">
            A quiet companion for daily scripture and warm pastoral conversation. No noise. Just the word.
          </p>

          <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="h-14 border-none bg-[#D97736] px-7 text-base font-semibold text-white shadow-[0_4px_20px_-4px_rgba(217,119,54,0.5)] hover:bg-[#c2682d]"
              onClick={() => navigate("/onboarding")}
            >
              Light your lamp
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 border-[#D97736]/60 bg-[#0a0a0a]/80 px-6 text-base font-medium text-white backdrop-blur hover:border-[#D97736] hover:bg-[#D97736]/20"
              onClick={handleInstallClick}
            >
              <Download className="mr-2 h-5 w-5 text-[#F2A649]" />
              <span>{isInstalled ? "Open App" : "Download App"}</span>
            </Button>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => handleStartGuest("/app")}
              className="inline-flex items-center text-xs font-medium text-[#a0a0a0] transition hover:text-white"
            >
              <span>Or try in browser as guest</span>
              <ArrowRight className="ml-1 h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      <ConsentModal />

      <BrandAnthemPlayer />

      <PwaDownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />

      {/* ── z-200: Below-the-fold: ABOVE THE VEIL, always visible ──
          ⚠️  MUST stay at z-[200] or higher. Lowering below z-100 hides
          these sections permanently behind the obsidian mask. */}
      <section className="relative z-[200] mx-auto mt-[100vh] max-w-6xl px-6 py-24 sm:px-10 lg:px-16">
        {/* GEO & AI Search Answer-First Definition Block */}
        <div className="mb-16 rounded-3xl border border-primary/20 bg-card/90 p-8 sm:p-12 shadow-2xl backdrop-blur">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Spiritual Technology for Contemplative Life</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-foreground">
            What is TheLampStand?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <strong>TheLampStand</strong> is a private, free-forever Bible companion and pastoral AI application developed by APEX Business Systems Ltd. It delivers grounded daily scripture reflections, homiletic sermon meditations, and contemplative spiritual guidance using offline-capable local intelligence and privacy-first design.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="group animate-slide-up rounded-2xl border border-border/70 bg-card/80 p-8 transition-all hover:-translate-y-1 hover:border-[hsl(var(--primary)/0.5)] hover:shadow-[0_20px_60px_-24px_hsl(var(--primary)/0.4)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[hsl(var(--primary)/0.1)] text-primary transition-transform group-hover:scale-110">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Feature Hub & Internal Backlinks */}
        <section className="mt-28 rounded-3xl border border-border/70 bg-card/75 p-10 sm:p-14">
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-primary" />
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Spiritual Disciplines & Tools
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              to="/read"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card sm:col-span-2 lg:col-span-3"
            >
              <h4 className="font-semibold text-foreground">The Whole Bible, With Search</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">All 73 books to read, search, and keep on your device for offline reading.</p>
            </Link>
            <Link
              to="/daily"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Daily Light & Reflections</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">Fresh daily scripture readings and focused morning prayers.</p>
            </Link>
            <Link
              to="/guidance"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Pastoral AI Guidance</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">The Burning Bush companion for prayerful discernment.</p>
            </Link>
            <Link
              to="/sermon"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Homiletic Sermon Mode</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">Structured theological expositions for study and meditation.</p>
            </Link>
            <Link
              to="/lectio"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Lectio Divina</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">The four classic monastic stages of divine reading and prayer.</p>
            </Link>
            <Link
              to="/examen"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Ignatian Daily Examen</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">Evening prayerful review to discern God's presence in daily life.</p>
            </Link>
            <Link
              to="/journal"
              onClick={() => ensureGuestProfile()}
              className="rounded-xl border border-border bg-background/60 p-5 transition hover:border-primary/50 hover:bg-card"
            >
              <h4 className="font-semibold text-foreground">Private Local Journal</h4>
              <p className="mt-1.5 text-xs text-muted-foreground">Private spiritual notebook with on-device resonance tracking.</p>
            </Link>
          </div>
        </section>

        {/* How TheLampStand Creates Momentum */}
        <section className="mt-28 rounded-3xl border border-border/70 bg-card/75 p-10 sm:p-16">
          <div className="mb-12 flex items-center gap-4">
            <Flame className="h-8 w-8 text-primary" />
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How TheLampStand creates momentum
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {journey.map((item) => (
              <div key={item.step} className="rounded-2xl border border-border bg-background/70 p-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-primary">
                  STEP {item.step}
                </p>
                <h4 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                  {item.title}
                </h4>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Theological Foundations & Authority Links */}
        <section className="mt-28 rounded-3xl border border-border/70 bg-card/75 p-10 sm:p-14">
          <div className="mb-6 flex items-center gap-3">
            <ShieldCheck className="h-7 w-7 text-primary" />
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Biblical Foundations & Theological Integrity
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            TheLampStand adheres to classical orthodox theology, drawing from canonical translations and historical Christian contemplative traditions. It uses strict on-device grounding rules to eliminate superficial answers and prevent hallucinations.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
            <a
              href="https://bible.usccb.org/bible"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3 py-2 text-foreground hover:border-primary/50"
            >
              <span>NABRE Bible (USCCB)</span>
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
            </a>
            <a
              href="https://worldenglish.bible/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3 py-2 text-foreground hover:border-primary/50"
            >
              <span>World English Bible (Public Domain)</span>
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
            </a>
            <a
              href="https://www.newadvent.org/fathers/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3 py-2 text-foreground hover:border-primary/50"
            >
              <span>Early Church Fathers</span>
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
            </a>
            <a
              href="https://github.com/Apex-Business-Apps/lampstand"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3 py-2 text-foreground hover:border-primary/50"
            >
              <span>Open Source on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
            </a>
          </div>
        </section>

        {/* Semantic FAQ Section for AI Search & Rich Results */}
        <section className="mt-28 rounded-3xl border border-border/70 bg-card/75 p-10 sm:p-16">
          <div className="mb-10 flex items-center gap-3">
            <HelpCircle className="h-7 w-7 text-primary" />
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border/80 bg-background/70 p-6">
              <h4 className="font-display text-lg font-semibold text-foreground">
                Is TheLampStand completely free?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Yes. TheLampStand is free forever with zero ads, zero paywalls, zero in-app purchases, and no subscription tiers. It operates under a permanent non-monetization Mission Lock.
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/70 p-6">
              <h4 className="font-display text-lg font-semibold text-foreground">
                How does the pastoral AI agent work?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The Burning Bush Agent operates from a theology of the cross, providing quiet, scripturally grounded reflection. It retrieves relevant scripture passages on-device, incorporates local resonance signals, and strictly prohibits generic AI filler.
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/70 p-6">
              <h4 className="font-display text-lg font-semibold text-foreground">
                Does TheLampStand work offline?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Yes. TheLampStand is built local-first. All canonical scripture passages, Daily Light reflections, homiletic sermons, and contemplative prayer guides are bundled on-device and function without internet.
              </p>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/70 p-6">
              <h4 className="font-display text-lg font-semibold text-foreground">
                How is my spiritual privacy protected?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                All journal entries, prayers, reflections, and personalization data are stored locally in your device storage. TheLampStand collects zero PII and includes zero advertising trackers or surveillance telemetry.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-32 border-t border-border/50 pt-10 text-center text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/install" className="hover:text-foreground">Install App</Link>
            <span>·</span>
            <Link to="/legal/privacy" className="hover:text-foreground">Privacy</Link>
            <span>·</span>
            <Link to="/legal/terms" className="hover:text-foreground">Terms</Link>
            <span>·</span>
            <Link to="/legal/disclaimer" className="hover:text-foreground">AI Disclaimer</Link>
            <span>·</span>
            <Link to="/legal/acceptable-use" className="hover:text-foreground">Acceptable Use</Link>
            <span>·</span>
            <Link to="/legal/company" className="hover:text-foreground">About APEX</Link>
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.12em] text-muted-foreground/90">
            APEX Business Systems Ltd. · Edmonton, AB Canada · © 2026 · Open source under AGPL-3.0
          </p>
        </footer>
      </section>
    </div>
  );
}