import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F6F5F2] font-['Plus_Jakarta_Sans',sans-serif] text-[#141414] flex flex-col">
      {/* Top Navbar */}
      <header className="w-full border-b border-[#E7E4DE] bg-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Find My College" className="w-8 h-auto" />
          <div>
            <span className="text-xl font-extrabold text-[#141414] tracking-tight">FinReady</span>
            <span className="text-xs text-[#5C5852] block -mt-1">Find My College</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/signin"
            className="px-4 py-2 rounded-xl text-sm font-bold text-[#141414] border border-[#E4E0D9] hover:bg-[#F6F5F2] transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/signin?mode=signup"
            className="px-4 py-2 rounded-xl text-sm font-bold bg-[#FF6A00] text-[#141414] hover:bg-[#E55F00] transition-colors shadow-sm"
          >
            Create account
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 flex flex-col items-center text-center">
        <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FFF1E6] text-[#8A3600] border border-[#FFD2AE] mb-6">
          AI Banking & Finance Interview Practice
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold text-[#141414] tracking-tight max-w-3xl leading-[1.15]">
          Master your finance interviews with realistic AI practice
        </h1>

        <p className="mt-6 text-lg md:text-xl text-[#5C5852] max-w-2xl leading-relaxed">
          Practise technical questions on Financial Statements, Valuation, Mutual Funds, Equities, etc. with Riya, your AI interviewer. Receive instant feedback grounded in expert answers.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/interview-setup"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-base hover:bg-[#E55F00] transition-colors shadow-sm"
          >
            Start an interview
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M5 12h14M13 18l6-6M13 6l6 6" />
            </svg>
          </Link>

          <Link
            to="/signin"
            className="px-6 py-3.5 rounded-xl bg-white border border-[#E4E0D9] text-[#141414] font-bold text-base hover:bg-[#FBFAF8] transition-colors"
          >
            Sign in with OTP
          </Link>
        </div>

        {/* 3 Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left w-full">
          <div className="p-6 rounded-[20px] bg-white border border-[#E7E4DE] shadow-sm flex flex-col gap-2">
            <span className="text-xs font-bold text-[#8A3600] bg-[#FFF1E6] px-2.5 py-1 rounded w-fit">01</span>
            <h2 className="text-lg font-bold text-[#141414] mt-1">Reviewed question bank</h2>
            <p className="text-sm text-[#5C5852] leading-relaxed">
              Questions covering core finance topics prepared by subject-matter experts, not random web scrape.
            </p>
          </div>

          <div className="p-6 rounded-[20px] bg-white border border-[#E7E4DE] shadow-sm flex flex-col gap-2">
            <span className="text-xs font-bold text-[#2440A8] bg-[#EAF0FF] px-2.5 py-1 rounded w-fit">02</span>
            <h2 className="text-lg font-bold text-[#141414] mt-1">Voice or text responses</h2>
            <p className="text-sm text-[#5C5852] leading-relaxed">
              Answer by speaking naturally or typing. Review and edit the transcript before submitting each answer.
            </p>
          </div>

          <div className="p-6 rounded-[20px] bg-white border border-[#E7E4DE] shadow-sm flex flex-col gap-2">
            <span className="text-xs font-bold text-[#1F6B45] bg-[#EAF7EE] px-2.5 py-1 rounded w-fit">03</span>
            <h2 className="text-lg font-bold text-[#141414] mt-1">Grounded feedback</h2>
            <p className="text-sm text-[#5C5852] leading-relaxed">
              AI evaluates your answer against verified expert reference answers, coaching both facts and delivery.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E4DE] bg-white py-6 px-6 text-center text-xs text-[#5C5852] flex flex-wrap justify-between items-center max-w-5xl mx-auto w-full">
        <span>Find My College · FinReady Banking & Finance Interview Practice</span>
        <Link to="/privacy" className="text-[#2440A8] font-semibold hover:underline">
          Privacy Notice (DEC-053)
        </Link>
      </footer>
    </div>
  );
}
