import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function InterviewSession() {
  const [mode, setMode] = useState('speak');
  const [answerText, setAnswerText] = useState(
    "An expense ratio is the yearly fee a fund charges, shown as a percentage of the money it manages. It covers fund management and running costs. It is taken out of the fund's assets, so the NAV already reflects it, and over many years a higher expense ratio means noticeably lower returns for the investor."
  );

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Top Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Link
            to="/home"
            aria-label="Back to home"
            className="w-11 h-11 rounded-xl border border-[#E4E0D9] bg-white text-[#141414] flex items-center justify-center hover:bg-[#F6F5F2] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#141414]">Mutual funds mock interview</h1>
            <p className="mt-1 text-sm text-[#5C5852]">Question 3 of 5 � you can leave any time, progress is saved</p>
          </div>
        </div>

        <div role="status" className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E4E0D9] text-[13px] font-semibold text-[#1F6B45]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          All progress saved
        </div>
      </header>

      {/* Progress Bars */}
      <div aria-label="Progress: question 3 of 5" className="grid grid-cols-5 gap-2 w-full">
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#FF6A00]" />
          <span className="text-xs text-[#6B665F]">Q1 � done</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#FF6A00]" />
          <span className="text-xs text-[#6B665F]">Q2 � done + follow-up</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#141414]" />
          <span className="text-xs font-bold text-[#141414]">Q3 � now</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#E4E0D9]" />
          <span className="text-xs text-[#6B665F]">Q4</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#E4E0D9]" />
          <span className="text-xs text-[#6B665F]">Q5</span>
        </div>
      </div>

      {/* Main Grid: Question + Answer (col-span-2) and Previous Feedback (col-span-1) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start w-full">
        {/* Left Area (span 2) */}
        <div className="xl:col-span-2 flex flex-col gap-5 min-w-0">
          {/* Riya Question Box */}
          <section className="bg-[#141414] text-white rounded-[20px] p-8 flex flex-col md:flex-row gap-8 items-center shadow-sm">
            {/* 220px Illustrated Avatar & Sound Wave Pill */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <div className="w-[180px] h-[180px] md:w-[210px] md:h-[210px] rounded-full border-[5px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC]">
                <svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Riya, the AI interviewer" className="block">
                  <rect x="0" y="0" width="200" height="200" fill="#FFE3CC" />
                  <path d="M50 96c0-44 24-62 50-62s50 18 50 62v40H50z" fill="#2A1A14" />
                  <path d="M30 200c4-38 30-54 70-54s66 16 70 54z" fill="#1E2A5A" />
                  <rect x="87" y="118" width="26" height="36" rx="11" fill="#C98B6B" />
                  <path d="M82 148l18 30l18-30z" fill="#FF6A00" />
                  <path d="M70 152l30 46l-38-8z" fill="#2A3A78" />
                  <path d="M130 152l-30 46l38-8z" fill="#2A3A78" />
                  <ellipse cx="100" cy="94" rx="34" ry="40" fill="#D9A07F" />
                  <ellipse cx="66" cy="98" rx="6" ry="9" fill="#C98B6B" />
                  <ellipse cx="134" cy="98" rx="6" ry="9" fill="#C98B6B" />
                  <path d="M64 88c2-28 20-42 40-40c18 2 32 14 32 36c-14-12-32-18-48-14c-10 2-18 8-24 18z" fill="#2A1A14" />
                  <path d="M80 89q7-5 14 0" stroke="#2A1A14" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <path d="M106 89q7-5 14 0" stroke="#2A1A14" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <ellipse cx="87" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
                  <ellipse cx="113" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
                  <circle cx="80" cy="112" r="6" fill="#E8957A" opacity="0.55" />
                  <circle cx="120" cy="112" r="6" fill="#E8957A" opacity="0.55" />
                  <path d="M88 116q12 10 24 0" stroke="#8A3E2A" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="66" cy="110" r="3" fill="#FF6A00" />
                  <circle cx="134" cy="110" r="3" fill="#FF6A00" />
                </svg>
              </div>

              {/* Animated Sound Wave Pill */}
              <div role="status" className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#232323]">
                <span aria-hidden="true" className="flex items-center gap-[3px] h-[18px]">
                  <span className="w-[3px] h-[6px] rounded-full bg-[#FF6A00] animate-pulse" />
                  <span className="w-[3px] h-[14px] rounded-full bg-[#FF6A00] animate-pulse" />
                  <span className="w-[3px] h-[18px] rounded-full bg-[#FF6A00] animate-pulse" />
                  <span className="w-[3px] h-[10px] rounded-full bg-[#FF6A00] animate-pulse" />
                  <span className="w-[3px] h-[16px] rounded-full bg-[#FF6A00] animate-pulse" />
                  <span className="w-[3px] h-[7px] rounded-full bg-[#FF6A00] animate-pulse" />
                </span>
                <span className="text-[13px] font-bold text-white">Riya is asking</span>
              </div>
              <span className="text-xs font-semibold text-[#A8A39B]">Riya � your AI interviewer</span>
            </div>

            {/* Question Details */}
            <div className="flex-1 min-w-0 flex flex-col gap-4">
              <span className="text-[13px] font-bold text-[#FF8A3D]">Question 3</span>
              <p className="text-2xl md:text-[24px] font-bold leading-snug tracking-tight text-white">
                What is an expense ratio, and how does it affect a mutual fund investor's returns?
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#3A3A3A] bg-[#222222] text-white text-sm font-semibold hover:bg-[#2A2A2A] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h2l3.5-4.5A.8.8 0 0111 5v14a.8.8 0 01-1.5.5L6 15z" />
                  </svg>
                  Play question again
                </button>
                <span className="text-[13px] text-[#A8A39B]">The question is also read aloud.</span>
              </div>
            </div>
          </section>

          {/* Answer Box */}
          <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#141414]">Your answer</h2>
              <div role="group" aria-label="Answer mode" className="flex p-1 rounded-xl bg-[#F0EDE8]">
                <button
                  type="button"
                  onClick={() => setMode('speak')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                    mode === 'speak' ? 'bg-white text-[#141414] shadow-sm' : 'text-[#5C5852]'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  Speak
                </button>
                <button
                  type="button"
                  onClick={() => setMode('type')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                    mode === 'type' ? 'bg-white text-[#141414] shadow-sm' : 'text-[#5C5852]'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="6" cy="10" r="1" />
                    <circle cx="10" cy="10" r="1" />
                    <circle cx="14" cy="10" r="1" />
                    <circle cx="18" cy="10" r="1" />
                    <line x1="8" y1="14" x2="16" y2="14" />
                  </svg>
                  Type
                </button>
              </div>
            </div>

            {mode === 'speak' && (
              <div className="flex flex-wrap items-center gap-3.5 p-3.5 rounded-xl bg-[#FFF1E6]">
                <button
                  type="button"
                  aria-label="Record again"
                  className="w-11 h-11 rounded-full bg-[#FF6A00] text-[#141414] flex items-center justify-center hover:bg-[#E55F00] transition-colors shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>
                <div className="flex-1 min-w-[200px]">
                  <div className="text-sm font-bold text-[#8A3600]">Recording stopped � 0:42</div>
                  <div className="text-xs text-[#5C5852] mt-0.5">Check the text below and fix anything the microphone misheard.</div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor="answer" className="text-xs font-semibold text-[#5C5852]">
                {mode === 'speak' ? 'Transcript (you can edit it)' : 'Type your answer'}
              </label>
              <textarea
                id="answer"
                rows={6}
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#E4E0D9] bg-[#FBFAF8] text-[15px] leading-relaxed text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-1">
              <span className="text-xs text-[#6B665F]">Microphone and playback are working. You can switch to typing at any time.</span>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setAnswerText('')}
                  className="px-4 py-2.5 rounded-xl border border-[#E4E0D9] bg-white text-[#141414] text-sm font-bold hover:bg-[#F6F5F2] transition-colors"
                >
                  Start over
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6A00] text-[#141414] text-sm font-extrabold hover:bg-[#E55F00] transition-colors shadow-sm"
                >
                  Submit answer
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 12h14M13 18l6-6M13 6l6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Area: Feedback on Previous Question (span 1) */}
        <aside aria-label="Feedback on the previous question" className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs font-bold text-[#6B665F]">Feedback � question 2</span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#F0EDE8] text-[#5C5852]">AI-generated</span>
          </div>
          <h2 className="text-base font-bold text-[#141414] leading-snug">Open-ended vs close-ended mutual funds</h2>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F6B45]">What went well</h3>
            <ul className="list-disc pl-4 text-xs text-[#3A3733] space-y-1.5 leading-relaxed">
              <li>You explained that open-ended funds let investors buy and redeem units at any time at NAV.</li>
              <li>You mentioned that close-ended funds have a fixed maturity date.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#B34700]">To make it stronger</h3>
            <ul className="list-disc pl-4 text-xs text-[#3A3733] space-y-1.5 leading-relaxed">
              <li>Add that close-ended units are listed on a stock exchange after the NFO, so you usually exit by selling to another investor.</li>
              <li>Name liquidity as the practical trade-off an interviewer is looking for.</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EAF0FF] flex flex-col gap-1">
            <span className="text-xs font-bold text-[#2440A8]">Follow-up you answered</span>
            <p className="text-xs text-[#1A2F7A] leading-relaxed">Why might a close-ended fund trade at a discount to its NAV?</p>
          </div>

          <Link to="/history" className="text-xs font-bold text-[#2440A8] hover:underline pt-1">
            See all feedback so far
          </Link>
        </aside>
      </div>
    </div>
  );
}
