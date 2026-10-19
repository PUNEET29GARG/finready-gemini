import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

const ALL_TOPICS = [
  { id: 'fs', name: 'Financial statements', initials: 'FS', desc: 'P&L, balance sheet, cash flow and how they connect.', meta: 'Practised 1 time', bg: '#FFF1E6', fg: '#8A3600' },
  { id: 'eq', name: 'Equities and capital markets', initials: 'EQ', desc: 'Stocks, IPOs, indices and how markets work.', meta: 'Practised 1 time', bg: '#EAF0FF', fg: '#2440A8' },
  { id: 'mf', name: 'Mutual funds', initials: 'MF', desc: 'Fund types, NAV, expense ratio, SIPs.', meta: 'In progress', bg: '#FFF1E6', fg: '#8A3600' },
  { id: 'aif', name: 'AIF and PMS', initials: 'AP', desc: 'Alternative investment funds and portfolio management services.', meta: 'New for you', bg: '#FDECEC', fg: '#A61B1B' },
  { id: 'val', name: 'Company valuation', initials: 'CV', desc: 'DCF, multiples and what drives value.', meta: 'Practised 1 time', bg: '#EAF0FF', fg: '#2440A8' },
  { id: 'tax', name: 'Taxation', initials: 'TX', desc: 'Direct and indirect tax basics for finance roles.', meta: 'Practised 1 time', bg: '#F0EDE8', fg: '#3A3733' },
  { id: 'mix', name: 'Mixed topics', initials: 'MX', desc: 'A bit of everything, like a real interview.', meta: 'New for you', bg: '#141414', fg: '#FF6A00' }
];

export default function InterviewSetup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic') || 'fs';
  const [selectedTopic, setSelectedTopic] = useState(topicParam);

  useEffect(() => {
    const t = searchParams.get('topic');
    if (t) setSelectedTopic(t);
  }, [searchParams]);

  const selectedObj = ALL_TOPICS.find((t) => t.id === selectedTopic) || ALL_TOPICS[0];

  const handleStart = () => {
    navigate(`/interview/session?topic=${selectedTopic}`);
  };

  return (
    <div className="flex flex-col gap-[22px]">
      {/* Header */}
      <header>
        <h1 className="text-[30px] font-extrabold tracking-tight">Interview practice</h1>
        <p className="text-[15px] text-[#5C5852] mt-1.5">Pick a topic. Riya asks the questions and gives you feedback after every answer.</p>
      </header>

      {/* Unfinished Interview Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3.5 p-4 sm:px-5 rounded-2xl bg-[#141414] text-white">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6A00] text-[#141414]">Unfinished</span>
          <span className="text-[15px] font-semibold">Mutual funds · question 3 of 5</span>
        </div>
        <Link
          to="/interview/session?topic=mf"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF6A00] text-[#141414] font-bold text-sm hover:bg-[#E55F00] transition-colors"
        >
          <span>Continue</span>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l14 0"></path>
            <path d="M13 18l6 -6"></path>
            <path d="M13 6l6 6"></path>
          </svg>
        </Link>
      </div>

      {/* Main Grid: 2 Columns Left, 1 Column Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Topic List */}
        <section aria-label="Choose a topic" className="lg:col-span-2 min-w-0">
          <h2 className="text-[19px] font-bold mb-3">Choose a topic</h2>
          <div role="radiogroup" aria-label="Topic" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ALL_TOPICS.map((t) => {
              const isSelected = t.id === selectedTopic;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedTopic(t.id)}
                  className={`flex gap-3.5 items-start text-left p-4 rounded-[18px] transition-all cursor-pointer border-2 ${
                    isSelected
                      ? 'bg-[#FFF1E6] border-[#FF6A00]'
                      : 'bg-white border-[#E7E4DE] hover:border-[#C4BFB6]'
                  }`}
                >
                  <span
                    style={{ background: t.bg, color: t.fg }}
                    className="flex-none w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm"
                  >
                    {t.initials}
                  </span>
                  <span className="flex flex-col gap-1 min-w-0">
                    <span className="text-[16px] font-bold text-[#141414]">{t.name}</span>
                    <span className="text-[13px] text-[#5C5852] leading-snug">{t.desc}</span>
                    <span className="text-[12px] font-bold text-[#6B665F] mt-0.5">{t.meta}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right Panel: Your Interview Summary */}
        <aside aria-label="Your interview" className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4.5 min-w-0 shadow-sm">
          <div>
            <span className="text-xs font-bold text-[#6B665F]">Your interview</span>
            <h2 className="text-[22px] font-extrabold tracking-tight text-[#141414] mt-1">{selectedObj.name}</h2>
          </div>

          <ul className="flex flex-col gap-2.5 text-sm text-[#2A2723]">
            <li className="flex items-center gap-2.5">
              <svg className="w-5 h-5 text-[#B34700] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5l10 -10"></path>
              </svg>
              <span>5 main questions</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg className="w-5 h-5 text-[#B34700] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5l10 -10"></path>
              </svg>
              <span>Up to 1 follow-up per question</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg className="w-5 h-5 text-[#B34700] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5l10 -10"></path>
              </svg>
              <span>Feedback after every answer</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg className="w-5 h-5 text-[#B34700] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5l10 -10"></path>
              </svg>
              <span>Answer by speaking or typing</span>
            </li>
          </ul>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F6F5F2] flex flex-col gap-2.5">
            <span className="text-[13px] font-bold">Quick voice check</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => alert('Microphone is working properly')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4E0D9] bg-white text-[13px] font-semibold text-[#141414] hover:bg-[#F0EDE8]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z"></path>
                  <path d="M5 10a7 7 0 0 0 14 0"></path>
                  <path d="M12 17l0 4"></path>
                </svg>
                <span>Test microphone</span>
              </button>
              <button
                type="button"
                onClick={() => alert('Speaker audio test played')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4E0D9] bg-white text-[13px] font-semibold text-[#141414] hover:bg-[#F0EDE8]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 8a5 5 0 0 1 0 8"></path>
                  <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"></path>
                </svg>
                <span>Test speaker</span>
              </button>
            </div>
            <span className="text-[12px] text-[#5C5852]">No microphone? You can still type every answer.</span>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className="w-full inline-flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-[#FF6A00] text-[#141414] font-extrabold text-[15px] hover:bg-[#E55F00] transition-colors shadow-sm"
          >
            <span>Start interview</span>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l14 0"></path>
              <path d="M13 18l6 -6"></path>
              <path d="M13 6l6 6"></path>
            </svg>
          </button>
          <span className="text-xs text-[#6B665F] text-center">2 of 3 interviews left today</span>
        </aside>
      </div>
    </div>
  );
}
