import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ShieldScene } from "../three/ShieldScene";

export function Hero() {
  return (
    <section className="relative bg-hero-gradient overflow-hidden">
      {/* Ambient olive glow behind the shield */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-[720px] h-[720px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(223, 228, 201, 0.55) 0%, rgba(223, 228, 201, 0.12) 45%, transparent 70%)",
        }}
      />

      {/* Subtle grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,58,63,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(15,58,63,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-content relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[88vh] py-20">
          {/* ── Left: Copy ─────────────────────────────────── */}
          <div className="order-2 lg:order-1 max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xs font-semibold uppercase tracking-[0.18em] text-accent">
                Final Year Research Project
              </span>
              <span className="w-px h-3 bg-border-strong" />
              <span className="flex items-center gap-1.5 text-2xs text-genuine-text font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-genuine animate-pulse" />
                Detection Engine Online
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-text-primary mb-6 text-balance">
              Intelligence for detecting fake accounts.
            </h1>

            <p className="text-lg text-text-secondary leading-relaxed mb-8 text-pretty max-w-lg">
              A machine learning system that analyzes social media account
              characteristics to identify suspicious and potentially
              fraudulent accounts.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/analyze"
                className="btn btn-primary btn-lg !rounded-full group"
              >
                Analyze an Account
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/technology"
                className="btn btn-secondary btn-lg !rounded-full"
              >
                Explore the Technology
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-4 text-2xs text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-genuine" />
                98.9% test accuracy
              </span>
              <span className="w-px h-3 bg-border" />
              <span>Explainable predictions</span>
            </div>
          </div>

          {/* ── Right: 3D Shield ─────────────────────────────── */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-square max-w-[560px] mx-auto">
              <ShieldScene />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}