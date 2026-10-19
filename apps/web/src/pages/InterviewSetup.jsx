import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const TOPICS = [
  { id: 'fs', name: 'Financial statements', initials: 'FS', desc: 'P&L, balance sheet, cash flow and how they connect.', meta: 'Practised 1 time', bg: 'bg-[#FFF1E6]', fg: 'text-[#8A3600]' },
  { id: 'eq', name: 'Equities and capital markets', initials: 'EQ', desc: 'Stocks, IPOs, indices and how markets work.', meta: 'Practised 1 time', bg: 'bg-[#EAF0FF]', fg: 'text-[#2440A8]' },
  { id: 'mf', name: 'Mutual funds', initials: 'MF', desc: 'Fund types, NAV, expense ratio, SIPs.', meta: 'In progress', bg: 'bg-[#FFF1E6]', fg: 'text-[#8A3600]' },
  { id: 'ap', name: 'AIF and PMS', initials: 'AP', desc: 'Alternative investment funds and portfolio management services.', meta: 'New for you', bg: 'bg-[#FDECEC]', fg: 'text-[#A61B1B]' },
  { id: 'cv', name: 'Company valuation', initials: 'CV', desc: 'DCF, multiples, enterprise value and equity value.', meta: 'Practised 1 time', bg: 'bg-[#EAF0FF]', fg: 'text-[#2440A8]' },
  { id: 'tx', name: 'Taxation', initials: 'TX', desc: 'Direct vs indirect tax, capital gains, corporate tax basics.', meta: 'Practised 1 time', bg: 'bg-[#EAF7EE]', fg: 'text-[#1F6B45]' },
  { id: 'mx', name: 'Mixed finance topics', initials: 'MX', desc: 'Questions across all categories for real interview simulation.', meta: 'Recommended', bg: 'bg-[#FFF1E6]', fg: 'text-[#FF6A00]' }
];

export default function InterviewSetup() {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') || 'mf';
  const [selectedId, setSelectedId] = useState(initialTopic);

  const selectedTopic = TOPICS.find(t => t.id === selectedId) || TOPICS[2];

  return (
    <div className="flex flex-col gap-6 w-full">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">Interview practice</h1>
        <p className="mt-1.5 text-[15px] text-[#5C5852]">
          Pick a topic. Riya asks the questions and gives you feedback after every answer.
        </p>
      </header>

      {/* Unfinished Interview Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3.5 p-4 rounded-2xl bg-[#141414] text-white">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6A00] text-[#141414]">
            Unfinished
          </span>
          <span className="text-sm font-semibold">Mutual funds · question 3 of 5</span>
        </div>
        <Link
          to="/interview"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF6A00] text-[#141414] font-bold text-sm hover:bg-[#E55F00] transition-colors"
        >
          Continue
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M13 18l6-6M13 6l6 6" />
          </svg>
        </Link>
      </div>

      {/* Main Grid: Topic Choices (col-span-2) + Aside Rules & Voice Check (col-span-1) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start w-full">
        {/* Topic Grid (span 2) */}
        <section aria-label="Choose a topic" className="xl:col-span-2 flex flex-col gap-3.5 min-w-0">
          <h2 className="text-lg font-bold text-[#141414]">Choose a topic</h2>
          <div role="radiogroup" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {TOPICS.map((t) => {
              const isChecked = t.id === selectedId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={isChecked}
                  onClick={() => setSelectedId(t.id)}
                  className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    isChecked
                      ? 'border-[#FF6A00] bg-[#FFF8F2] shadow-sm'
                      : 'border-[#E7E4DE] bg-white hover:border-[#D0CCC5]'
                  }`}
                >
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${t.bg} ${t.fg}`}>
                    {t.initials}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[15px] font-bold text-[#141414]">{t.name}</span>
                    <span className="text-xs text-[#5C5852] leading-snug mt-1">{t.desc}</span>
                    <span className="text-xs font-semibold text-[#6B665F] mt-2">{t.meta}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Aside: Rules, Voice Check, Start Button (span 1) */}
        <aside aria-label="Your interview details" className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <div>
            <span className="text-xs font-bold text-[#6B665F]">Your interview</span>
            <h2 className="text-xl font-extrabold text-[#141414] mt-1">{selectedTopic.name}</h2>
          </div>

          <ul className="space-y-2.5 text-xs text-[#2A2723]">
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              5 main technical questions
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              Up to 1 follow-up question per answer
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              Instant feedback grounded in expert answers
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#FF6A00]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              Answer by speaking or typing
            </li>
          </ul>

          <div className="p-3.5 rounded-xl bg-[#F6F5F2] flex flex-col gap-2.5">
            <span className="text-xs font-bold text-[#141414]">Quick voice check</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => alert('Microphone check: Working properly')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E0D9] bg-white text-xs font-semibold text-[#141414] hover:bg-[#F6F5F2]"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
                Test microphone
              </button>
              <button
                type="button"
                onClick={() => alert('Speaker check: Playing test tone')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E0D9] bg-white text-xs font-semibold text-[#141414] hover:bg-[#F6F5F2]"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M15.536 8.464a5 5 0 010 7.072M6 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h2l3.5-4.5A.8.8 0 0111 5v14a.8.8 0 01-1.5.5L6 15z" />
                </svg>
                Test speaker
              </button>
            </div>
            <span className="text-[11px] text-[#5C5852]">No microphone? You can still type every answer.</span>
          </div>

          <Link
            to="/interview"
            className="w-full py-3.5 px-4 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-sm text-center hover:bg-[#E55F00] transition-colors shadow-sm"
          >
            Start interview
          </Link>

          <span className="text-[11px] text-[#6B665F] text-center">2 of 3 interviews left today</span>
        </aside>
      </div>
    </div>
  );
}
