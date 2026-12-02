'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Code2,
  Lock,
  ArrowRight,
  Clock,
  Smartphone,
  Camera,
  BookOpen,
  AlertTriangle,
  XCircle,
  X,
  Mic,
  CalendarClock,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import {
  getExamScheduleStatus,
  formatCountdown,
  hasCompletedCurrentExam,
} from '@/lib/examSchedule';
import { isBraveBrowser } from '@/lib/mediaHelpers';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [showExamPopup, setShowExamPopup] = useState(true);
  const [alreadyAttended, setAlreadyAttended] = useState(false);
  const [isBrave, setIsBrave] = useState(false);
  const clockOffsetRef = useRef(0);

  useEffect(() => {
    isBraveBrowser().then(setIsBrave).catch(() => {});
  }, []);

  useEffect(() => {
    async function fetchTests() {
      try {
        const res = await fetch('/api/admin/manage', { cache: 'no-store' });
        const data = await res.json();
        const serverNow =
          typeof data.serverTimeMs === 'number' ? data.serverTimeMs : Date.now();
        clockOffsetRef.current = serverNow - Date.now();
        setNowMs(serverNow);

        const loadedTests =
          data.success && data.tests?.length > 0
            ? data.tests
            : [
                {
                  id: 'demo-java-test',
                  title: 'Java Foundation Test',
                  description:
                    'Official Core Java, OOPs concepts, and Problem Solving examination.',
                  durationMinutes: 90,
                  scheduledStartTime: '2026-12-04T00:45:00+05:30',
                  entryWindowMinutes: 30,
                  alwaysOpen: false,
                },
              ];
        setTests(loadedTests);
        const firstTest = loadedTests[0];
        if (hasCompletedCurrentExam(firstTest, data.submissionCount, serverNow)) {
          setAlreadyAttended(true);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchTests();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now() + clockOffsetRef.current), 250);
    return () => clearInterval(timer);
  }, []);

  const primaryTest = tests[0] || {
    id: 'demo-java-test',
    title: 'Java Foundation Test',
    description: 'Official Core Java, OOPs concepts, and Problem Solving examination.',
    durationMinutes: 90,
    scheduledStartTime: '2026-12-04T00:45:00+05:30',
    entryWindowMinutes: 30,
    alwaysOpen: false,
  };

  const schedule = getExamScheduleStatus(primaryTest, nowMs);
  const isExpiredAbsent = schedule.status === 'EXPIRED';
  const isUpcoming = schedule.status === 'UPCOMING';
  const isBlockedAttended = !schedule.alwaysOpen && alreadyAttended;
  const isLive = schedule.status === 'LIVE' && !isBlockedAttended;

  const formattedStart = new Date(schedule.startMs).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const formattedEnd = new Date(schedule.endMs).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] bg-dot-grid text-[#141210] dark:bg-[#09090B] dark:text-[#FAFAFA] flex flex-col justify-between selection:bg-red-600 selection:text-white dark:selection:bg-yellow-400 dark:selection:text-black transition-colors">
      {/* Top Navigation Bar */}
      <header className="border-b border-[#D4CEC3] dark:border-zinc-800 bg-white/95 dark:bg-[#0C0C0F]/95 backdrop-blur sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-red-600 dark:bg-yellow-400 flex items-center justify-center text-white dark:text-black shadow-xs">
              <Terminal className="w-5 h-5 stroke-[2.25]" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-[#141210] dark:text-white">
                  PODCAST
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 dark:bg-yellow-400/15 dark:text-yellow-400 dark:border-yellow-400/30">
                  EXAM
                </span>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-zinc-400 font-medium hidden sm:block">
                Proctored Java Assessment Environment
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/prepare"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F5F1EA] hover:bg-[#EBE5DA] text-[#141210] border border-[#D4CEC3] dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
              <span>Practice Lab</span>
            </Link>

            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#141210] hover:bg-stone-800 text-white dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-white border border-transparent dark:border-zinc-700 transition"
            >
              <Lock className="w-3.5 h-3.5 text-red-400 dark:text-yellow-400" />
              <span className="hidden sm:inline">Teacher Console</span>
              <span className="sm:hidden">Admin</span>
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* EXAM STATUS MODAL */}
      {!loading && showExamPopup && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-[#121215] border border-[#D4CEC3] dark:border-zinc-800 rounded-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setShowExamPopup(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-800 hover:bg-stone-100 dark:text-zinc-500 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 transition"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>

            {isExpiredAbsent ? (
              <>
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/30 flex items-center justify-center">
                  <XCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                    Marked Absent
                  </span>
                  <h2 className="text-xl font-bold text-[#141210] dark:text-white">
                    Entry Window Closed
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                    <strong>{primaryTest.title}</strong> started on <strong>{formattedStart}</strong> and the {schedule.windowMinutes}-minute joining window has expired.
                  </p>
                </div>
                <button
                  onClick={() => setShowExamPopup(false)}
                  className="w-full py-2.5 bg-[#141210] hover:bg-stone-800 text-white dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-lg text-xs font-semibold transition"
                >
                  Dismiss Notice
                </button>
              </>
            ) : isBlockedAttended ? (
              <>
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-yellow-400/10 dark:text-yellow-400 dark:border-yellow-400/30 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-red-100 text-red-800 dark:bg-yellow-400/15 dark:text-yellow-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                    Submission Recorded
                  </span>
                  <h2 className="text-xl font-bold text-[#141210] dark:text-white">
                    {primaryTest.title}
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                    You have already submitted this examination. Re-entry is disabled.
                  </p>
                </div>
                <button
                  onClick={() => setShowExamPopup(false)}
                  className="w-full py-2.5 bg-[#141210] hover:bg-stone-800 text-white dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-lg text-xs font-semibold transition"
                >
                  Close
                </button>
              </>
            ) : isLive ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-red-600 dark:bg-yellow-400 text-white dark:text-black flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-red-600 dark:text-yellow-400">
                      <span className="w-2 h-2 rounded-full bg-red-600 dark:bg-yellow-400 animate-ping" />
                      Assessment Live
                    </span>
                    <h2 className="text-lg font-bold text-[#141210] dark:text-white leading-snug">
                      {primaryTest.title}
                    </h2>
                  </div>
                </div>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  {schedule.alwaysOpen
                    ? 'The examination is open for live access. Camera and microphone permissions are mandatory.'
                    : 'The examination has started. Enter before the joining window closes or you will be marked Absent.'}
                </p>
                <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 font-mono text-xs font-bold text-[#141210] dark:text-yellow-400 tabular-nums">
                  {schedule.alwaysOpen
                    ? 'STATUS: OPEN FOR LIVE ACCESS'
                    : `ENTRY CLOSES IN: ${formatCountdown(schedule.msUntilExpiry)}`}
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href={`/test/${primaryTest.id}`}
                    className="w-full py-3 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition"
                  >
                    <span>Enter Exam Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setShowExamPopup(false)}
                    className="w-full py-1.5 text-xs text-stone-500 hover:text-stone-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-medium"
                  >
                    Dismiss
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 border border-red-200 dark:bg-yellow-400/15 dark:text-yellow-400 dark:border-yellow-400/30 flex items-center justify-center shrink-0">
                    <CalendarClock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-red-600 dark:text-yellow-400 block">
                      Scheduled Examination
                    </span>
                    <h2 className="text-lg font-bold text-[#141210] dark:text-white leading-snug">
                      {primaryTest.title}
                    </h2>
                  </div>
                </div>
                <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                  Starts sharp on <strong className="text-[#141210] dark:text-white">{formattedStart}</strong>. Entry window closes after{' '}
                  <strong>{schedule.windowMinutes} minutes ({formattedEnd})</strong>.
                </p>
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                    Starts In
                  </span>
                  <span className="text-xl font-bold font-mono text-red-600 dark:text-yellow-400 tabular-nums">
                    {formatCountdown(schedule.msUntilStart)}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/prepare"
                    className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open Practice Lab</span>
                  </Link>
                  <button
                    onClick={() => setShowExamPopup(false)}
                    className="w-full py-1.5 text-xs text-stone-500 hover:text-stone-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-medium"
                  >
                    View Exam Details
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex-1 w-full space-y-8">
        {/* Top Hero Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D4CEC3] dark:border-zinc-800 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-red-600 dark:text-yellow-400">
              <span className="w-2 h-2 rounded-full bg-red-600 dark:bg-yellow-400" />
              <span>Academic Year 2026 &bull; Secure Proctoring</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141210] dark:text-white">
              Online Java Examination Portal
            </h1>
            <p className="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
              {schedule.alwaysOpen
                ? 'Assessment is currently open. Ensure Google Chrome (Desktop/Laptop) with active Camera & Microphone before entering.'
                : 'Timed assessment with strict entry window, dual-device QR proctoring, and automated Java test-case evaluation.'}
            </p>
          </div>

          {/* Live IST Clock / Status Pill */}
          <div className="shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-[#121215] border border-[#D4CEC3] dark:border-zinc-800 shadow-sm">
            <Clock className="w-4 h-4 text-red-600 dark:text-yellow-400" />
            <div className="text-left">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                Schedule Status
              </div>
              <div className="text-xs font-mono font-bold text-[#141210] dark:text-white tabular-nums">
                {isExpiredAbsent
                  ? 'WINDOW EXPIRED'
                  : isUpcoming
                  ? `OPENS IN ${formatCountdown(schedule.msUntilStart)}`
                  : schedule.alwaysOpen
                  ? 'LIVE • ALWAYS OPEN'
                  : `LIVE • ${formatCountdown(schedule.msUntilExpiry)} LEFT`}
              </div>
            </div>
          </div>
        </div>

        {/* Brave Browser Warning */}
        {isBrave && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-500/40 text-red-900 dark:text-red-200 text-xs flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">Brave Browser Detected — Switch to Google Chrome</div>
              <p className="mt-0.5 leading-relaxed opacity-90">
                Brave Shields can mute your microphone and block live audio monitoring. Use{' '}
                <strong>Google Chrome</strong> before starting your exam.
              </p>
            </div>
          </div>
        )}

        {/* 12-Column Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 7 COLS: Primary Exam Card */}
          <div className="lg:col-span-7">
            {isExpiredAbsent ? (
              <div className="bg-white dark:bg-[#121215] border-2 border-red-500/60 dark:border-red-500/50 rounded-2xl p-7 space-y-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                    Absent &bull; Window Expired
                  </span>
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-[#141210] dark:text-white">
                    {primaryTest.title}
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                    This examination started on <strong>{formattedStart}</strong> and the {schedule.windowMinutes}-minute entry window closed at <strong>{formattedEnd}</strong>. You have been marked <strong>Absent</strong>.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 text-xs text-stone-600 dark:text-zinc-400 flex items-center justify-between gap-3">
                  <span>Use the Practice Lab to prepare for upcoming assessments.</span>
                  <Link
                    href="/prepare"
                    className="shrink-0 font-bold text-red-600 dark:text-yellow-400 hover:underline"
                  >
                    Practice Lab &rarr;
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl overflow-hidden shadow-[0_8px_28px_-8px_rgba(20,18,16,0.12)] dark:shadow-none">
                {/* Top Accent Bar */}
                <div className="h-2 w-full bg-gradient-to-r from-red-700 via-red-600 to-rose-500 dark:from-yellow-500 dark:via-yellow-400 dark:to-amber-300" />

                <div className="p-6 sm:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-red-600 dark:text-yellow-400">
                        Active Assessment
                      </span>
                      <h2 className="text-2xl font-bold text-[#141210] dark:text-white">
                        {primaryTest.title}
                      </h2>
                      <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed max-w-lg">
                        {primaryTest.description ||
                          'Comprehensive evaluation covering Core Java, OOPs concepts, and Problem Solving.'}
                      </p>
                    </div>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                        Duration
                      </div>
                      <div className="text-base font-bold font-mono text-[#141210] dark:text-white mt-0.5">
                        {primaryTest.durationMinutes || 90} Min
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                        Sections
                      </div>
                      <div className="text-base font-bold font-mono text-[#141210] dark:text-white mt-0.5">
                        20 MCQ + 10 Code
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                        Max Score
                      </div>
                      <div className="text-base font-bold font-mono text-red-600 dark:text-yellow-400 mt-0.5">
                        100 Marks
                      </div>
                    </div>
                  </div>

                  {/* Schedule Info Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 text-xs">
                    <span className="text-stone-600 dark:text-zinc-400">
                      Scheduled Start:{' '}
                      <strong className="text-[#141210] dark:text-white">{formattedStart}</strong>
                    </span>
                    <span className="font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                      Entry Window: {schedule.windowMinutes} min
                    </span>
                  </div>

                  {/* Action CTA */}
                  <div>
                    {isBlockedAttended ? (
                      <div className="w-full py-3.5 bg-[#F3EFEA] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-700 text-stone-700 dark:text-zinc-300 rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-yellow-400" />
                        <span>You have already completed/submitted this examination.</span>
                      </div>
                    ) : isUpcoming ? (
                      <button
                        disabled
                        className="w-full py-3.5 bg-[#F3EFEA] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 text-stone-600 dark:text-zinc-400 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 cursor-not-allowed tabular-nums"
                      >
                        <Clock className="w-4 h-4 text-red-600 dark:text-yellow-400" />
                        <span>
                          Unlocks in {formatCountdown(schedule.msUntilStart)}
                        </span>
                      </button>
                    ) : (
                      <Link
                        href={`/test/${primaryTest.id}`}
                        className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2.5 transition active:scale-[0.99]"
                      >
                        <span>Start {primaryTest.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT 5 COLS: Proctoring Protocol */}
          <div className="lg:col-span-5 bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-6 space-y-5 shadow-[0_8px_28px_-8px_rgba(20,18,16,0.12)] dark:shadow-none">
            <div className="flex items-center justify-between border-b border-[#D4CEC3] dark:border-zinc-800 pb-3.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#141210] dark:text-white">
                Proctoring Protocol
              </h3>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 dark:bg-yellow-400/10 dark:text-yellow-400 dark:border-yellow-400/30">
                Mandatory
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-center shrink-0 font-mono text-xs font-bold text-red-600 dark:text-yellow-400">
                  01
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#141210] dark:text-white">
                    <Smartphone className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
                    <span>Dual-Device QR Lock</span>
                  </div>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 leading-relaxed">
                    Scan the QR code on your phone and keep it aside. Switching apps or locking your phone triggers auto-submission.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-center shrink-0 font-mono text-xs font-bold text-red-600 dark:text-yellow-400">
                  02
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#141210] dark:text-white">
                    <Camera className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
                    <Mic className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
                    <span>Live Camera & Audio Feed</span>
                  </div>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 leading-relaxed">
                    Both webcam and microphone remain active and monitored live by the invigilator throughout the session.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-center shrink-0 font-mono text-xs font-bold text-red-600 dark:text-yellow-400">
                  03
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#141210] dark:text-white">
                    <Code2 className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
                    <span>Tab-Switch & Copy Guard</span>
                  </div>
                  <p className="text-[11px] text-stone-600 dark:text-zinc-400 leading-relaxed">
                    Full-screen enforcement with automated grading of all attempted MCQs and Java solutions on submission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Assigned Tests */}
        {tests.length > 1 && (
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              Additional Assessments
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tests.slice(1).map((t) => (
                <div
                  key={t.id}
                  className="p-4 bg-white dark:bg-[#121215] border border-[#D4CEC3] dark:border-zinc-800 rounded-xl flex items-center justify-between gap-4"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#141210] dark:text-white">{t.title}</h4>
                    <span className="text-xs font-mono text-stone-500 dark:text-zinc-400">
                      {t.durationMinutes} mins
                    </span>
                  </div>
                  <Link
                    href={`/test/${t.id}`}
                    className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-lg text-xs font-bold transition"
                  >
                    Start &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D4CEC3] dark:border-zinc-800 py-5 text-center text-xs text-stone-500 dark:text-zinc-500 bg-white dark:bg-[#0C0C0F]">
        <p>Podcast Examination &amp; Proctoring System &bull; Academic Year 2026</p>
      </footer>
    </div>
  );
}
