'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { isBraveBrowser } from '@/lib/mediaHelpers';
import {
  BookOpen,
  ArrowLeft,
  Code2,
  ShieldCheck,
  HelpCircle,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  AlertCircle,
  Footprints,
  Camera,
  Mic,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import CodeEditor from '@/components/CodeEditor';
import ThemeToggle from '@/components/ThemeToggle';
import TopicDiagram from '@/components/prepare/TopicDiagram';
import WebcamProctor from '@/components/WebcamProctor';
import AnimatedExplainer from '@/components/prepare/AnimatedExplainer';
import McqPracticePanel from '@/components/prepare/McqPracticePanel';
import { PREPARE_TOPICS } from '@/data/prepareTopics';

export default function PreparePage() {
  const practiceCounterRef = useRef(0);
  const [permStatus, setPermStatus] = useState({
    camGranted: false,
    micGranted: false,
    checking: true,
    error: '',
    audioSuspended: false,
    micMuted: false,
  });
  const [permRetryCount, setPermRetryCount] = useState(0);
  const [isBrave, setIsBrave] = useState(false);

  useEffect(() => {
    isBraveBrowser().then(setIsBrave).catch(() => {});
  }, []);
  const [activeTabId, setActiveTabId] = useState(PREPARE_TOPICS[0].id); // topic.id | 'mcq-practice'
  const [compilerOpen, setCompilerOpen] = useState(false);
  const [compilerQuestion, setCompilerQuestion] = useState({
    id: 'prep-init',
    title: PREPARE_TOPICS[0].examples[0].title,
    sampleInput: PREPARE_TOPICS[0].examples[0].sampleInput,
    starterCode: PREPARE_TOPICS[0].examples[0].code,
  });

  const currentTopicIndex = PREPARE_TOPICS.findIndex((t) => t.id === activeTabId);
  const currentTopic =
    currentTopicIndex >= 0 ? PREPARE_TOPICS[currentTopicIndex] : PREPARE_TOPICS[0];

  const handleOpenPractice = (example, idx) => {
    practiceCounterRef.current += 1;
    setCompilerQuestion({
      id: `prep_${currentTopic.id}_${idx}_${practiceCounterRef.current}`,
      title: example.title,
      sampleInput: example.sampleInput || '',
      starterCode: example.code,
    });
    setCompilerOpen(true);
  };

  const handleOpenBlankSandbox = () => {
    practiceCounterRef.current += 1;
    const fallback = currentTopic.examples?.[0] || PREPARE_TOPICS[0].examples[0];
    setCompilerQuestion({
      id: `prep_sandbox_${practiceCounterRef.current}`,
      title: 'Java Practice Sandbox',
      sampleInput: fallback.sampleInput || '',
      starterCode: fallback.code,
    });
    setCompilerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] bg-dot-grid text-[#141210] dark:bg-[#09090B] dark:text-[#FAFAFA] flex flex-col transition-colors">
      {/* Hidden Camera & Microphone Proctor in PREPARE mode */}
      <WebcamProctor
        isActive={true}
        mode="PREPARE"
        studentName="Practice Student"
        rollNo="PREPARE-MODE"
        testId="prepare-sandbox"
        retryTrigger={permRetryCount}
        onPermissionStatus={setPermStatus}
      />

      {/* MANDATORY CAMERA & MICROPHONE GATE IN PREPARE MODE */}
      {(!permStatus.camGranted || !permStatus.micGranted || permStatus.audioSuspended || permStatus.micMuted) && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-[#121215] border-2 border-red-600 dark:border-yellow-400 rounded-2xl p-7 shadow-2xl text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-yellow-400/15 text-red-600 dark:text-yellow-400 border border-red-200 dark:border-yellow-400/30 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-red-100 dark:bg-yellow-400/20 text-red-800 dark:text-yellow-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                Mandatory Proctoring Access
              </span>
              <h2 className="text-xl font-bold text-[#141210] dark:text-white">
                {permStatus.camGranted && permStatus.micGranted && permStatus.micMuted
                  ? 'Microphone Is Muted on Device'
                  : permStatus.camGranted && permStatus.micGranted && permStatus.audioSuspended
                  ? 'Activate Live Microphone & Start'
                  : 'Camera & Microphone Required'}
              </h2>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">
                {permStatus.checking
                  ? 'Requesting Camera & Microphone permissions. Please click "Allow" in the browser popup...'
                  : permStatus.camGranted && permStatus.micGranted && permStatus.micMuted
                  ? 'Your microphone is muted at the OS/browser level (common in Brave Shields, muted laptop mic key Fn+F4, or Bluetooth headset). Switch to Google Chrome and unmute your microphone.'
                  : permStatus.camGranted && permStatus.micGranted && permStatus.audioSuspended
                  ? 'Camera & Microphone permissions are granted! Tap the button below once to activate live audio monitoring and enter Preparation Mode.'
                  : permStatus.error ||
                    'You must grant both Camera and Microphone permissions to access Preparation Mode.'}
              </p>
              {isBrave && (
                <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/40 text-[11px] text-red-800 dark:text-red-200 font-medium text-left">
                  <strong>Brave Browser Detected:</strong> Brave Shields can mute microphone audio. Please open this portal in <strong>Google Chrome</strong>.
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-bold ${
                  permStatus.camGranted
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                    : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-500/40 text-red-800 dark:text-red-300'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>{permStatus.camGranted ? 'Camera Allowed' : 'Camera Required'}</span>
              </div>
              <div
                className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-bold ${
                  permStatus.micGranted && !permStatus.micMuted
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                    : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-500/40 text-red-800 dark:text-red-300'
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>
                  {!permStatus.micGranted
                    ? 'Mic Required'
                    : permStatus.micMuted
                    ? 'Mic Muted'
                    : 'Mic Allowed'}
                </span>
              </div>
            </div>

            {(!permStatus.camGranted || !permStatus.micGranted) && (
              <div className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 text-[11px] text-stone-600 dark:text-zinc-400 text-left space-y-1">
                <div className="font-bold text-[#141210] dark:text-white">If you clicked Block/Deny earlier:</div>
                <p>
                  Click the <strong>Lock / Camera icon</strong> next to the website URL, change{' '}
                  <strong>Camera</strong> &amp; <strong>Microphone</strong> to <strong>Allow</strong>,
                  then tap the button below.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              {permStatus.camGranted && permStatus.micGranted && permStatus.audioSuspended && !permStatus.micMuted ? (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('proctor-unlock-audio'))}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mic className="w-4 h-4" />
                  <span>Start Preparation &amp; Activate Mic</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={permStatus.checking}
                  onClick={() => setPermRetryCount((c) => c + 1)}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${permStatus.checking ? 'animate-spin' : ''}`} />
                  <span>
                    {permStatus.checking
                      ? 'Checking Permissions...'
                      : permStatus.micMuted
                      ? 'Re-Check Microphone'
                      : 'Allow Camera & Microphone'}
                  </span>
                </button>
              )}
              <Link
                href="/"
                className="text-xs text-stone-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-yellow-400 font-medium py-1"
              >
                &larr; Back to Exam Portal
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Clean Top Header */}
      <header className="border-b border-[#D4CEC3] dark:border-zinc-800 bg-white dark:bg-[#0C0C0F] px-4 py-3 sticky top-0 z-20 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] dark:bg-zinc-900 hover:bg-stone-100 dark:hover:bg-zinc-800 text-stone-700 dark:text-zinc-200 border border-[#D4CEC3] dark:border-zinc-700 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Exam Portal</span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-yellow-400/15 text-red-600 dark:text-yellow-400 border border-red-200 dark:border-yellow-400/30 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-bold text-sm text-[#141210] dark:text-white">Prepare for Exam</h1>
                <p className="text-[11px] text-stone-500 dark:text-zinc-400">
                  Beginner Articles, Visual Explainers &amp; Java Practice
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle compact />
            <button
              onClick={handleOpenBlankSandbox}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black text-xs font-bold shadow-xs transition"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Open Java Compiler</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F1EA] dark:bg-zinc-900 text-[#141210] dark:text-zinc-200 border border-[#D4CEC3] dark:border-zinc-700 text-[11px] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-red-600 dark:text-yellow-400" />
              <span>
                {permStatus.camGranted && permStatus.micGranted ? 'Cam & Mic Active' : 'Permission Required'}
              </span>
            </span>
          </div>
        </div>
      </header>

      {/* Simple 2-Column Article Workspace */}
      <div className="flex-1 max-w-6xl w-full mx-auto flex flex-col md:flex-row gap-6 p-4 md:py-6">
        {/* Left Navigation */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-3 shadow-sm space-y-1.5 md:sticky md:top-20">
            <div className="px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-stone-400 dark:text-zinc-500">
              Java Study Modules
            </div>

            {PREPARE_TOPICS.map((topic, idx) => {
              const isActive = activeTabId === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTabId(topic.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition border cursor-pointer ${
                    isActive
                      ? 'bg-red-600 text-white border-red-600 dark:bg-yellow-400 dark:text-black dark:border-yellow-400 font-bold shadow-xs'
                      : 'bg-white dark:bg-[#121215] hover:bg-[#F5F1EA] dark:hover:bg-zinc-900 text-[#141210] dark:text-zinc-200 border-transparent hover:border-[#D4CEC3] dark:hover:border-zinc-700 font-medium'
                  }`}
                >
                  <div
                    className={`text-[10px] font-mono font-semibold ${
                      isActive ? 'text-red-100 dark:text-black/75' : 'text-red-600 dark:text-yellow-400'
                    }`}
                  >
                    {topic.badge}
                  </div>
                  <div className="mt-0.5 leading-snug">
                    {idx + 1}. {topic.title}
                  </div>
                </button>
              );
            })}

            <div className="pt-2 mt-2 border-t border-[#D4CEC3] dark:border-zinc-800">
              <button
                onClick={() => setActiveTabId('mcq-practice')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition border flex items-center justify-between cursor-pointer ${
                  activeTabId === 'mcq-practice'
                    ? 'bg-red-600 text-white border-red-600 dark:bg-yellow-400 dark:text-black dark:border-yellow-400 font-bold shadow-xs'
                    : 'bg-red-50 hover:bg-red-100 text-red-900 border-red-200 dark:bg-yellow-400/10 dark:hover:bg-yellow-400/20 dark:text-yellow-300 dark:border-yellow-400/30 font-semibold'
                }`}
              >
                <span>MCQ Practice Quiz</span>
                <HelpCircle className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </aside>

        {/* Clean Single-Column Article Reader */}
        <main className="flex-1 min-w-0 max-w-3xl">
          {activeTabId === 'mcq-practice' ? (
            <McqPracticePanel />
          ) : (
            <article className="space-y-5">
              {/* Article Title */}
              <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-2 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 dark:bg-yellow-400" />
                <span className="inline-block px-2.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 dark:bg-yellow-400/15 dark:text-yellow-400 dark:border-yellow-400/30 text-[10px] font-mono font-bold uppercase tracking-wider">
                  {currentTopic.badge}
                </span>
                <h2 className="text-2xl font-extrabold text-[#141210] dark:text-white">{currentTopic.title}</h2>
                <p className="text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">{currentTopic.subtitle}</p>
              </div>

              {/* Crisp Vector Architecture Diagram */}
              <TopicDiagram topicId={currentTopic.id} />

              {/* Animated Visual Explainer */}
              <AnimatedExplainer animationType={currentTopic.animationType} />

              {/* 1. Definition & Analogy */}
              {currentTopic.definition && (
                <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-3">
                  <h3 className="text-sm font-bold text-[#141210] dark:text-white">What Is It? (Simple Definition)</h3>
                  <p className="text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                    {currentTopic.definition.summary}
                  </p>
                  {currentTopic.definition.analogy && (
                    <div className="p-3.5 rounded-xl bg-red-50/70 dark:bg-yellow-400/10 border border-red-200 dark:border-yellow-400/30 text-xs text-red-950 dark:text-yellow-100 flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-red-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono font-bold uppercase text-[10px] tracking-wider block text-red-700 dark:text-yellow-400 mb-0.5">
                          Real-World Analogy
                        </span>
                        <span className="leading-relaxed">{currentTopic.definition.analogy}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. Why & When + Important Rules (Bullet Points) */}
              <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-5">
                {currentTopic.whyAndWhen && (
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-[#141210] dark:text-white">Why &amp; When Do We Use It?</h3>
                    <ul className="space-y-2">
                      {currentTopic.whyAndWhen.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-stone-700 dark:text-zinc-300 bg-[#F5F1EA] dark:bg-zinc-900 px-3.5 py-2.5 rounded-xl border border-[#D4CEC3] dark:border-zinc-800"
                        >
                          <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentTopic.keyRules && (
                  <div className="space-y-2.5 pt-2 border-t border-[#D4CEC3] dark:border-zinc-800">
                    <h3 className="text-sm font-bold text-[#141210] dark:text-white">
                      Key Rules &amp; Common Mistakes to Remember
                    </h3>
                    <ul className="space-y-2">
                      {currentTopic.keyRules.map((rule) => (
                        <li
                          key={rule}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-stone-700 dark:text-zinc-300 bg-[#F5F1EA] dark:bg-zinc-900 px-3.5 py-2.5 rounded-xl border border-[#D4CEC3] dark:border-zinc-800"
                        >
                          <AlertCircle className="w-4 h-4 text-red-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Simple Comparison Table */}
                {currentTopic.comparisonTable && (
                  <div className="pt-3 border-t border-[#D4CEC3] dark:border-zinc-800 overflow-x-auto">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 mb-2">
                      Quick Comparison
                    </h3>
                    <table className="w-full text-left text-xs border border-[#CFC7BA] dark:border-zinc-800 rounded-xl overflow-hidden">
                      <thead className="bg-[#F5F1EA] dark:bg-zinc-900 text-[#141210] dark:text-white font-bold border-b border-[#CFC7BA] dark:border-zinc-800">
                        <tr>
                          {currentTopic.comparisonTable.headers.map((h) => (
                            <th key={h} className="px-3.5 py-2.5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4CEC3] dark:divide-zinc-800">
                        {currentTopic.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-[#121215]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 ${
                                  cIdx === 0 ? 'font-bold text-[#141210] dark:text-yellow-400' : 'text-stone-600 dark:text-zinc-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* 3. Step-by-Step Visual Working Trace */}
              {currentTopic.visualTrace && (
                <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <Footprints className="w-4 h-4 text-red-600 dark:text-yellow-400" />
                    <h3 className="text-sm font-bold text-[#141210] dark:text-white">
                      {currentTopic.visualTrace.title}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {currentTopic.visualTrace.steps.map((s) => (
                      <div
                        key={s.step}
                        className="p-3.5 rounded-xl bg-[#F5F1EA] dark:bg-zinc-900 border border-[#D4CEC3] dark:border-zinc-800 flex flex-col sm:flex-row sm:items-start gap-3"
                      >
                        <span className="w-6 h-6 rounded-full bg-red-600 dark:bg-yellow-400 text-white dark:text-black text-xs font-bold flex items-center justify-center shrink-0">
                          {s.step}
                        </span>
                        <div className="flex-1 space-y-1">
                          <div className="font-mono text-xs font-bold text-[#141210] dark:text-white">
                            {s.codeLine}
                          </div>
                          <div className="inline-block px-2.5 py-0.5 rounded-md bg-red-50 dark:bg-yellow-400/15 border border-red-200 dark:border-yellow-400/30 font-mono text-[11px] text-red-800 dark:text-yellow-300 font-semibold">
                            {s.state}
                          </div>
                          <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">{s.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Code Examples with Practice Button */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-zinc-400 px-1">
                  Code Examples — Click Practice to Run &amp; Edit
                </h3>

                {currentTopic.examples.map((ex, idx) => (
                  <div
                    key={ex.title}
                    className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
                  >
                    <div className="px-4 py-3 bg-[#F5F1EA] dark:bg-zinc-900 border-b border-[#D4CEC3] dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-[#141210] dark:text-white">{ex.title}</div>
                        {ex.description && (
                          <div className="text-[11px] text-stone-500 dark:text-zinc-400">{ex.description}</div>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenPractice(ex, idx)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black text-xs font-bold shadow-xs transition shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Practice</span>
                      </button>
                    </div>

                    <pre className="p-4 text-xs font-mono text-[#141210] dark:text-zinc-200 overflow-x-auto leading-relaxed bg-white dark:bg-[#121215]">
                      {ex.code}
                    </pre>

                    {ex.expectedOutput && (
                      <div className="px-4 py-2.5 bg-[#F5F1EA] dark:bg-zinc-900 border-t border-[#D4CEC3] dark:border-zinc-800 text-[11px] font-mono text-red-800 dark:text-yellow-300">
                        <span className="font-sans font-bold text-stone-500 dark:text-zinc-400 uppercase text-[10px] mr-2">
                          Sample Output:
                        </span>
                        <span className="whitespace-pre-wrap">{ex.expectedOutput}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Sequential Article Navigation */}
              <div className="flex items-center justify-between pt-2 pb-6">
                <button
                  onClick={() =>
                    currentTopicIndex > 0 && setActiveTabId(PREPARE_TOPICS[currentTopicIndex - 1].id)
                  }
                  disabled={currentTopicIndex <= 0}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-700 text-[#141210] dark:text-zinc-200 hover:bg-[#F5F1EA] dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Article</span>
                </button>

                {currentTopicIndex < PREPARE_TOPICS.length - 1 ? (
                  <button
                    onClick={() => setActiveTabId(PREPARE_TOPICS[currentTopicIndex + 1].id)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black transition cursor-pointer"
                  >
                    <span>Next Article</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTabId('mcq-practice')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white dark:bg-yellow-400 dark:hover:bg-yellow-300 dark:text-black transition cursor-pointer"
                  >
                    <span>Try MCQ Practice Quiz</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          )}
        </main>
      </div>

      {/* Practice Compiler Modal (Opens when student clicks "Practice" on any code block) */}
      {compilerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6">
          <div className="bg-white dark:bg-[#121215] border border-[#CFC7BA] dark:border-zinc-800 rounded-2xl w-full max-w-5xl h-[90vh] max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3 bg-[#F5F1EA] dark:bg-zinc-900 border-b border-[#D4CEC3] dark:border-zinc-800 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-red-600 dark:text-yellow-400" />
                <span className="font-bold text-sm text-[#141210] dark:text-white">
                  Practice Compiler &bull; {compilerQuestion.title}
                </span>
              </div>
              <button
                onClick={() => setCompilerOpen(false)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-[#CFC7BA] dark:border-zinc-700 text-xs font-semibold text-[#141210] dark:text-zinc-200 hover:bg-[#FAF8F5] dark:hover:bg-zinc-700 transition"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close Compiler</span>
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto p-3 bg-[#FAF8F5] dark:bg-[#09090B]">
              <CodeEditor key={compilerQuestion.id} question={compilerQuestion} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
