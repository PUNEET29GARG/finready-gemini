import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Greeting Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">Good evening, Aarav</h1>
          <p className="mt-1.5 text-[15px] text-[#5C5852]">Ready for today's practice?</p>
        </div>

        <div className="flex items-center gap-3">
          <div title="Practice streak" className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF1E6] border border-[#FFD2AE]">
            <svg viewBox="0 0 48 48" className="w-6 h-6">
              <path d="M24 3c2 8 13 12 13 25a13 13 0 01-26 0c0-6 3-10 6-12c0 4 2 6 4 6c0-8-2-12 3-19z" fill="#FF6A00" />
              <path d="M24 25c2 3 6 5 6 10a6 6 0 01-12 0c0-3 2-5 3-6c0 2 1 3 2 3c0-3-1-5 1-7z" fill="#C80000" />
            </svg>
            <span className="text-base font-extrabold text-[#141414]">6</span>
            <span className="text-xs font-semibold text-[#8A3600]">day streak</span>
          </div>

          <Link to="/account" className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#E4E0D9] bg-white hover:bg-[#F6F5F2] transition-colors">
            <span className="w-8 h-8 rounded-full bg-[#EAF0FF] text-[#2440A8] flex items-center justify-center font-bold text-xs">
              AK
            </span>
            <span className="text-sm font-semibold text-[#141414]">Aarav Kapoor</span>
          </Link>
        </div>
      </header>

      {/* Hero Card */}
      <section aria-label="Interview practice" className="bg-[#141414] text-white rounded-[24px] p-7 grid grid-cols-1 lg:grid-cols-2 gap-7">
        <div className="flex flex-col gap-4 min-w-0">
          <div className="flex items-center gap-3.5">
            <div className="w-[72px] h-[72px] rounded-full border-[3px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC] shrink-0">
              <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" className="block">
                <rect x="0" y="0" width="200" height="200" fill="#FFE3CC" />
                <path d="M50 96c0-44 24-62 50-62s50 18 50 62v40H50z" fill="#2A1A14" />
                <path d="M30 200c4-38 30-54 70-54s66 16 70 54z" fill="#1E2A5A" />
                <rect x="87" y="118" width="26" height="36" rx="11" fill="#C98B6B" />
                <path d="M82 148l18 30l18-30z" fill="#FF6A00" />
                <ellipse cx="100" cy="94" rx="34" ry="40" fill="#D9A07F" />
                <path d="M64 88c2-28 20-42 40-40c18 2 32 14 32 36c-14-12-32-18-48-14c-10 2-18 8-24 18z" fill="#2A1A14" />
                <ellipse cx="87" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
                <ellipse cx="113" cy="99" rx="3.5" ry="4.5" fill="#2A1A14" />
                <path d="M88 116q12 10 24 0" stroke="#8A3E2A" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6A00] text-[#141414]">
                Unfinished interview
              </span>
              <div className="text-xs text-[#BDB8B0] mt-1.5">Riya saved your place 2 hours ago</div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Mutual funds mock interview</h2>
            <p className="mt-1 text-sm text-[#BDB8B0]">Question 3 of 5 · started on your phone</p>
          </div>

          <div aria-label="Progress: 2 of 5 questions answered" className="grid grid-cols-5 gap-2">
            <div className="h-2 rounded-full bg-[#FF6A00]" />
            <div className="h-2 rounded-full bg-[#FF6A00]" />
            <div className="h-2 rounded-full bg-[#7A4A2A]" />
            <div className="h-2 rounded-full bg-[#333333]" />
            <div className="h-2 rounded-full bg-[#333333]" />
          </div>

          <div>
            <Link
              to="/interview"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-sm hover:bg-[#E55F00] transition-colors"
            >
              Continue interview
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 12h14M13 18l6-6M13 6l6 6" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Start a New Interview Area */}
        <div className="flex flex-col gap-3.5 min-w-0 lg:pl-7 lg:border-l lg:border-[#2E2E2E]">
          <div>
            <h2 className="text-xl font-extrabold text-white">Start a new interview</h2>
            <p className="mt-1 text-xs text-[#BDB8B0]">Pick a topic and Riya takes it from there.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to="/interview-setup?topic=fs" className="px-3.5 py-2 rounded-full border border-[#3A3A3A] text-white text-xs font-semibold hover:border-[#FF6A00] transition-colors">
              Financial statements
            </Link>
            <Link to="/interview-setup?topic=cv" className="px-3.5 py-2 rounded-full border border-[#3A3A3A] text-white text-xs font-semibold hover:border-[#FF6A00] transition-colors">
              Company valuation
            </Link>
            <Link to="/interview-setup?topic=mx" className="px-3.5 py-2 rounded-full border border-[#FF6A00] text-[#FFB27A] text-xs font-bold hover:bg-[#1E1E1E] transition-colors">
              Mixed topics
            </Link>
            <Link to="/interview-setup" className="px-3.5 py-2 rounded-full text-[#FFB27A] text-xs font-bold hover:underline">
              All topics
            </Link>
          </div>

          <Link
            to="/interview-setup"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border border-[#FF6A00] text-white font-bold text-sm hover:bg-[#1E1E1E] transition-colors mt-auto"
          >
            Choose a topic and start
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M5 12h14M13 18l6-6M13 6l6 6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Recent Interviews Card */}
      <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#141414]">Recent practice</h2>
          <Link to="/history" className="text-sm font-bold text-[#2440A8] hover:underline">
            View all history
          </Link>
        </div>

        <div className="divide-y divide-[#F0EDE8]">
          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-[#141414]">Financial statements</div>
              <div className="text-xs text-[#5C5852]">Completed · 12 Oct 2026</div>
            </div>
            <Link to="/history" className="text-xs font-bold text-[#2440A8] hover:underline">
              Review feedback
            </Link>
          </div>
          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-[#141414]">Equities and capital markets</div>
              <div className="text-xs text-[#5C5852]">Completed · 10 Oct 2026</div>
            </div>
            <Link to="/history" className="text-xs font-bold text-[#2440A8] hover:underline">
              Review feedback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
