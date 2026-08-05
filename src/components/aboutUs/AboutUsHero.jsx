import React from "react";
import aboutHero from "../../assets/about-hero.jpg";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";

export default function AboutUsHero({
  badgeText = "ដៃគូចែករំលែកចំណេះដឹង",
  title = "បើកទំព័រថ្មី នៃចំណេះដឹង និងការចែករំលែក",
  subtitle = "យើងជឿជាក់លើតម្លៃនៃការអាន និងការជម្រុញឱ្យកុមារស្គាល់ពិភពចំណេះដឹងតាមរយៈការចែករំលែកសៀវភៅ និងការកសាងទម្លាប់អានជានិរន្តរ៍។",
  primaryBtnText = "ស្វែងរកសៀវភៅ",
  secondaryBtnText = "ចូលរួមជាមួយយើង",
  onPrimaryClick = () => {},
  onSecondaryClick = () => {},
}) {
  const khmerFontClass = {
    fontFamily: "'Noto Serif Khmer', 'Khmer OS Battambang', serif",
  };

  return (
    <section className="relative w-full py-12 md:py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      {/* Container */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/90 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs md:text-sm font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span style={khmerFontClass}>{badgeText}</span>
            </div>

            {/* Headline */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text)] dark:text-white leading-tight"
              style={khmerFontClass}
            >
              {title.includes("ចំណេះដឹង") ? (
                <>
                  {title.split("ចំណេះដឹង")[0]}
                  <span className="text-blue-600 dark:text-blue-400">
                    ចំណេះដឹង
                  </span>
                  {title.split("ចំណេះដឹង")[1]}
                </>
              ) : (
                title
              )}
            </h1>

            {/* Description */}
            <p
              className="text-black dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl"
              style={khmerFontClass}
            >
              {subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Primary Blue Button */}
              <button
                onClick={onPrimaryClick}
                style={khmerFontClass}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm md:text-base transition-all duration-200 shadow-md hover:shadow-lg transform active:scale-95"
              >
                <span>{primaryBtnText}</span>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </button>

              {/* Secondary Button with Blue Hover & Icon Accent */}
              <button
                onClick={onSecondaryClick}
                style={khmerFontClass}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/80 dark:bg-slate-800/80 border border-[var(--border)] text-[var(--text)] dark:text-slate-200 font-medium text-sm md:text-base hover:bg-blue-50 dark:hover:bg-slate-700/60 transition-all duration-200 shadow-sm transform active:scale-95"
              >
                <span>{secondaryBtnText}</span>
                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Graphic & Floating Feature Nodes */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px]">
            {/* Background Decorative Orbit Rings */}
            <div className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full border border-dashed border-blue-300/60 dark:border-blue-700/40 animate-spin-slow pointer-events-none" />
            <div className="absolute w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] rounded-full border border-[var(--border)] pointer-events-none" />

            {/* Central Main Visual / Illustration Container */}
            <div className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-3xl shadow-[var(--shadow)] flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-300 overflow-hidden">
              <img
                src={aboutHero}
                alt="Children sharing books and learning together"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Node 1: Top Right */}
            <div className="absolute -top-2 right-4 sm:right-8 z-20 flex items-center gap-2 bg-white/85 dark:bg-slate-800/90 px-3.5 py-2 rounded-full shadow-lg border border-[var(--border)]">
              <div className="p-1.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
                <Share2 className="w-4 h-4" />
              </div>
              <span
                className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                style={khmerFontClass}
              >
                ចែករំលែក
              </span>
            </div>

            {/* Floating Node 2: Middle Right */}
            <div className="absolute top-1/2 -right-2 sm:-right-4 -translate-y-1/2 z-20 flex items-center gap-2 bg-white/85 dark:bg-slate-800/90 px-3.5 py-2 rounded-full shadow-lg border border-[var(--border)]">
              <div className="p-1.5 rounded-full bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <span
                className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                style={khmerFontClass}
              >
                ការអាន
              </span>
            </div>

            {/* Floating Node 3: Bottom Left */}
            <div className="absolute bottom-2 left-2 sm:left-6 z-20 flex items-center gap-2 bg-white/85 dark:bg-slate-800/90 px-3.5 py-2 rounded-full shadow-lg border border-[var(--border)]">
              <div className="p-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400">
                <Heart className="w-4 h-4" />
              </div>
              <span
                className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                style={khmerFontClass}
              >
                ក្ដីស្រឡាញ់
              </span>
            </div>

            {/* Floating Node 4: Top Left */}
            <div className="absolute top-6 left-4 sm:left-8 z-20 flex items-center gap-2 bg-white/85 dark:bg-slate-800/90 px-3.5 py-2 rounded-full shadow-lg border border-[var(--border)]">
              <div className="p-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400">
                <Users className="w-4 h-4" />
              </div>
              <span
                className="text-xs font-semibold text-slate-800 dark:text-slate-200"
                style={khmerFontClass}
              >
                សហគមន៍
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Social Proof / Partner Strip */}
        <div
          className="mt-14 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-6"
          style={khmerFontClass}
        >
          <p
            className="text-xs md:text-sm font-semibold text-[var(--text-muted)] dark:text-slate-400"
            style={khmerFontClass}
          >
            ដៃគូ និងសហគមន៍ដែលជឿជាក់លើបេសកកម្មយើង៖
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-80 grayscale hover:grayscale-0 transition-all duration-300 text-[var(--text)] dark:text-slate-300 font-bold text-sm md:text-base">
            <span>បណ្ណាល័យសហគមន៍</span>
            <span>សាលារៀន</span>
            <span>មូលនិធិអប់រំ</span>
            <span>ក្លឹបអ្នកអាន</span>
          </div>
        </div>
      </div>
    </section>
  );
}
