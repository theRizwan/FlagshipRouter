"use client";

import { useEffect, useMemo, useState } from "react";
import { bigDataQuestions } from "@/data/big-data-questions";

const modes = [
  { id: "quick", title: "Quick practice", count: 20, subtitle: "A focused warm-up", icon: "bolt" },
  { id: "mixed", title: "Mixed set", count: 50, subtitle: "Balanced coverage", icon: "shuffle" },
  { id: "full", title: "Full question bank", count: 205, subtitle: "Complete exam prep", icon: "school" },
];

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export default function QuizPage() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [bookmarks, setBookmarks] = useState(new Set());
  const [elapsed, setElapsed] = useState(0);
  const [showGrid, setShowGrid] = useState(false);

  useEffect(() => {
    if (!started || finished) return undefined;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  const current = questions[index];
  const selected = current ? answers[current.id] : undefined;
  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () => questions.filter((question) => answers[question.id] === question.answer).length,
    [questions, answers]
  );
  const progress = questions.length ? ((index + 1) / questions.length) * 100 : 0;

  function begin(mode) {
    let set = [...bigDataQuestions];
    if (mode !== "full") set = shuffle(set).slice(0, mode === "quick" ? 20 : 50);
    setQuestions(set);
    setIndex(0);
    setAnswers({});
    setBookmarks(new Set());
    setElapsed(0);
    setFinished(false);
    setStarted(true);
  }

  function selectAnswer(label) {
    if (!current || selected) return;
    setAnswers((previous) => ({ ...previous, [current.id]: label }));
  }

  function goNext() {
    if (index === questions.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
  }

  function toggleBookmark() {
    if (!current) return;
    setBookmarks((previous) => {
      const next = new Set(previous);
      if (next.has(current.id)) next.delete(current.id);
      else next.add(current.id);
      return next;
    });
  }

  function reset() {
    setStarted(false);
    setFinished(false);
    setQuestions([]);
    setIndex(0);
    setAnswers({});
    setBookmarks(new Set());
    setElapsed(0);
  }

  if (!started) {
    return (
      <main className="relative min-h-[100dvh] overflow-hidden bg-[#f7f9fc] text-[#172033]">
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_12%_20%,rgba(99,102,241,.10),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(45,212,191,.10),transparent_24%)]" />
        <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#4f46e5] text-white shadow-[0_10px_24px_rgba(79,70,229,.22)]">
              <span className="material-symbols-outlined text-[24px]">database</span>
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight">BigData Quiz</p>
              <p className="text-xs font-semibold text-slate-400">IBM Question Bank</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-500 shadow-sm sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            205 questions
          </div>
        </header>

        <section className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1fr_440px] lg:pt-16">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-indigo-600 shadow-sm">
              <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              Exam preparation
            </div>
            <h1 className="text-[42px] font-black leading-[1.05] tracking-[-0.04em] text-[#172033] sm:text-[58px]">
              Master Big Data,
              <span className="block text-indigo-600">one question at a time.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">
              Practice Hadoop, Spark, Kafka, NiFi, security, streaming, and the complete IBM Big Data question bank.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["205", "Questions"],
                ["10+", "Topics"],
                ["100%", "Mobile ready"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,.04)]">
                  <div className="text-xl font-black text-[#172033] sm:text-2xl">{value}</div>
                  <div className="mt-1 text-[11px] font-bold text-slate-400 sm:text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,.10)] sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-lg font-extrabold">Choose a quiz</p>
                <p className="mt-1 text-sm text-slate-400">Pick a pace that works for you</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <span className="material-symbols-outlined">tune</span>
              </div>
            </div>

            <div className="space-y-3">
              {modes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => begin(mode.id)}
                  className="group flex w-full items-center gap-4 rounded-[18px] border border-slate-200 p-3.5 text-left transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/40 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-slate-100 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <span className="material-symbols-outlined">{mode.icon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-extrabold">{mode.title}</div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-400">{mode.subtitle}</div>
                  </div>
                  <div className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-500 group-hover:bg-white">
                    {mode.count}
                  </div>
                </button>
              ))}
            </div>

            <button onClick={() => begin("quick")} className="mt-5 flex w-full items-center justify-center gap-2 rounded-[16px] bg-[#4f46e5] py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_rgba(79,70,229,.25)] transition hover:bg-[#4338ca]">
              Start practice
              <span className="material-symbols-outlined text-[19px]">arrow_forward</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (finished) {
    const percent = questions.length ? Math.round((score / questions.length) * 100) : 0;
    const incorrect = questions.length - score;
    return (
      <main className="min-h-[100dvh] bg-[#f7f9fc] px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,.10)] sm:p-8">
          <button onClick={reset} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="mx-auto mt-2 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-2xl font-black text-white">
              {percent}
            </div>
          </div>
          <h1 className="mt-5 text-center text-3xl font-black tracking-tight">Quiz complete</h1>
          <p className="mt-2 text-center text-sm font-semibold text-slate-400">
            You scored {score} out of {questions.length} in {formatTime(elapsed)}
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {[
              [score, "Correct", "text-emerald-600", "check_circle"],
              [incorrect, "Missed", "text-rose-500", "cancel"],
              [bookmarks.size, "Bookmarked", "text-indigo-600", "bookmark"],
            ].map(([value, label, color, icon]) => (
              <div key={label} className="rounded-2xl border border-slate-200 p-3 text-center">
                <span className={`material-symbols-outlined ${color}`}>{icon}</span>
                <div className="mt-1 text-xl font-black">{value}</div>
                <div className="text-[11px] font-bold text-slate-400">{label}</div>
              </div>
            ))}
          </div>

          <div className="mt-7 space-y-3">
            <button onClick={() => begin("quick")} className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-indigo-600 py-3.5 text-sm font-extrabold text-white">
              Practice again
              <span className="material-symbols-outlined text-[18px]">replay</span>
            </button>
            <button onClick={reset} className="w-full rounded-[16px] border border-slate-200 py-3.5 text-sm font-extrabold text-slate-600">
              Back to home
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-[#f7f9fc] text-[#172033]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-xl sm:px-7">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <button onClick={reset} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-extrabold">Question {index + 1} <span className="text-slate-400">of {questions.length}</span></p>
              <div className="flex items-center gap-2 text-xs font-black text-slate-500">
                <span className="material-symbols-outlined text-[17px]">schedule</span>
                {formatTime(elapsed)}
              </div>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <button onClick={() => setShowGrid(true)} className="hidden h-10 items-center gap-2 rounded-full border border-slate-200 px-3 text-xs font-extrabold text-slate-600 sm:flex">
            <span className="material-symbols-outlined text-[18px]">grid_view</span>
            Overview
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-5 sm:px-7 sm:py-8 lg:grid-cols-[1fr_280px]">
        <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,.06)] sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black text-indigo-600">
              Question {current.id}
            </span>
            <button onClick={toggleBookmark} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${bookmarks.has(current.id) ? "border-indigo-200 bg-indigo-50 text-indigo-600" : "border-slate-200 text-slate-400"}`}>
              <span className={`material-symbols-outlined ${bookmarks.has(current.id) ? "fill-1" : ""}`}>bookmark</span>
            </button>
          </div>

          <h1 className="mt-5 text-xl font-extrabold leading-[1.45] tracking-tight sm:text-[26px]">{current.text}</h1>

          <div className="mt-6 space-y-3">
            {current.options.map((option) => {
              const isSelected = selected === option.label;
              const isCorrect = selected && option.label === current.answer;
              const isWrong = isSelected && option.label !== current.answer;
              let style = "border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/30";
              if (isCorrect) style = "border-emerald-300 bg-emerald-50";
              else if (isWrong) style = "border-rose-300 bg-rose-50";
              else if (isSelected) style = "border-indigo-300 bg-indigo-50";

              return (
                <button
                  key={option.label}
                  onClick={() => selectAnswer(option.label)}
                  disabled={Boolean(selected)}
                  className={`flex w-full items-center gap-3 rounded-[16px] border p-3.5 text-left transition sm:p-4 ${style}`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border text-sm font-black ${isCorrect ? "border-emerald-500 bg-emerald-500 text-white" : isWrong ? "border-rose-500 bg-rose-500 text-white" : "border-slate-200 bg-slate-50 text-slate-500"}`}>
                    {isCorrect ? <span className="material-symbols-outlined text-[18px]">check</span> : isWrong ? <span className="material-symbols-outlined text-[18px]">close</span> : option.label}
                  </span>
                  <span className="text-sm font-bold leading-6 sm:text-[15px]">{option.text}</span>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className={`mt-5 flex items-start gap-3 rounded-[16px] border p-4 ${selected === current.answer ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
              <span className={`material-symbols-outlined ${selected === current.answer ? "text-emerald-600" : "text-rose-500"}`}>
                {selected === current.answer ? "verified" : "info"}
              </span>
              <div>
                <p className="text-sm font-black">{selected === current.answer ? "Correct!" : "Not quite"}</p>
                {selected !== current.answer && (
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    The correct answer is <span className="font-black text-slate-700">{current.answer}. {current.options.find((option) => option.label === current.answer)?.text}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <button
              onClick={() => setIndex((value) => Math.max(0, value - 1))}
              disabled={index === 0}
              className="flex h-11 items-center gap-2 rounded-[14px] border border-slate-200 px-3 text-sm font-extrabold text-slate-600 disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[19px]">arrow_back</span>
              <span className="hidden sm:inline">Previous</span>
            </button>
            <button
              onClick={goNext}
              disabled={!selected}
              className="flex h-11 items-center gap-2 rounded-[14px] bg-indigo-600 px-5 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(79,70,229,.18)] disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              {index === questions.length - 1 ? "Finish" : "Next"}
              <span className="material-symbols-outlined text-[19px]">{index === questions.length - 1 ? "check" : "arrow_forward"}</span>
            </button>
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,.05)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-extrabold">Overview</p>
                <p className="mt-1 text-xs font-semibold text-slate-400">{answeredCount} answered</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <span className="material-symbols-outlined text-[20px]">task_alt</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-5 gap-2">
              {questions.map((question, questionIndex) => {
                const answer = answers[question.id];
                const state = answer
                  ? answer === question.answer
                    ? "bg-emerald-500 text-white"
                    : "bg-rose-500 text-white"
                  : questionIndex === index
                    ? "border-indigo-300 bg-indigo-50 text-indigo-600"
                    : "border-slate-200 bg-slate-50 text-slate-400";
                return (
                  <button key={question.id} onClick={() => setIndex(questionIndex)} className={`h-9 rounded-[9px] border text-xs font-black ${state}`}>
                    {questionIndex + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {showGrid && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/30 backdrop-blur-sm sm:items-center sm:justify-center" onClick={() => setShowGrid(false)}>
          <div className="max-h-[82dvh] w-full rounded-t-[28px] bg-white p-5 sm:max-w-lg sm:rounded-[28px]" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-extrabold">Question overview</p>
                <p className="mt-1 text-xs font-semibold text-slate-400">{answeredCount} of {questions.length} answered</p>
              </div>
              <button onClick={() => setShowGrid(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="mt-5 grid grid-cols-6 gap-2 overflow-y-auto sm:grid-cols-8">
              {questions.map((question, questionIndex) => {
                const answer = answers[question.id];
                const state = answer
                  ? answer === question.answer ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                  : questionIndex === index ? "border-indigo-300 bg-indigo-50 text-indigo-600" : "border-slate-200 bg-slate-50 text-slate-400";
                return (
                  <button key={question.id} onClick={() => { setIndex(questionIndex); setShowGrid(false); }} className={`h-10 rounded-[10px] border text-xs font-black ${state}`}>
                    {questionIndex + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
