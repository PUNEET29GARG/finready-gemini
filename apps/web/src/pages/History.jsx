import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_HISTORY = [
  {
    id: 'mf-1',
    topicId: 'mf',
    topic: 'Mutual funds',
    answered: '2 of 5 answered',
    date: '15 Oct 2026',
    status: 'In progress',
    until: 'In 90 days',
    action: 'Resume',
    key: 'in_progress',
    selected: false,
    details: {
      statusLabel: 'In progress · 15 Oct 2026',
      questions: [
        { q: '1. What is an open-ended mutual fund?', fb: 'Clear definition. Good explanation of continuous purchase and redemption at NAV.' },
        { q: '2. Explain the difference between NAV and stock price.', fb: 'Well answered on supply and demand vs portfolio value. Link to expense ratio next time.' }
      ]
    }
  },
  {
    id: 'fs-1',
    topicId: 'fs',
    topic: 'Financial statements',
    answered: '5 of 5 answered',
    date: '12 Oct 2026',
    status: 'Completed',
    until: '10 Jan 2027',
    action: 'Open',
    key: 'completed',
    selected: true,
    details: {
      statusLabel: 'Completed · 12 Oct 2026',
      questions: [
        { q: '1. How do the three financial statements connect?', fb: 'Clear structure. Next time, link net profit to retained earnings explicitly.' },
        { q: '2. Why can a profitable company run out of cash?', fb: 'Good receivables example. Also mention inventory build-up.', followUp: '+ 1 follow-up' },
        { q: '3. What does negative working capital tell you?', fb: 'Correct. Add that it can be normal for businesses like large retailers.' },
        { q: '4. How does depreciation affect each statement?', fb: 'P&L and balance sheet covered. Add the add-back in the cash-flow statement.' },
        { q: '5. Revenue vs cash from operations?', fb: 'Strong, well-structured answer.' }
      ]
    }
  },
  {
    id: 'val-1',
    topicId: 'val',
    topic: 'Company valuation',
    answered: '5 of 5 answered',
    date: '8 Oct 2026',
    status: 'Completed',
    until: '6 Jan 2027',
    action: 'Open',
    key: 'completed',
    selected: false,
    details: {
      statusLabel: 'Completed · 8 Oct 2026',
      questions: [
        { q: '1. What are the main valuation methodologies?', fb: 'Covered DCF, precedent transactions, and trading multiples clearly.' },
        { q: '2. Walk me through calculating WACC.', fb: 'Good formula breakdown. Remember to state cost of equity using CAPM.' }
      ]
    }
  },
  {
    id: 'eq-1',
    topicId: 'eq',
    topic: 'Equities and capital markets',
    answered: '5 of 5 answered',
    date: '30 Sep 2026',
    status: 'Completed',
    until: '29 Dec 2026',
    action: 'Open',
    key: 'completed',
    selected: false,
    details: {
      statusLabel: 'Completed · 30 Sep 2026',
      questions: [
        { q: '1. Primary vs secondary capital markets?', fb: 'Accurate distinction between capital raising and investor trading.' }
      ]
    }
  }
];

export default function History() {
  const [filter, setFilter] = useState('all');
  const [records, setRecords] = useState(INITIAL_HISTORY);
  const [selectedId, setSelectedId] = useState('fs-1');

  const filtered = records.filter((r) => {
    if (filter === 'all') return true;
    return r.key === filter;
  });

  const selectedItem = records.find((r) => r.id === selectedId) || records[0];

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    if (selectedId === id && updated.length > 0) {
      setSelectedId(updated[0].id);
    }
  };

  return (
    <div className="flex flex-col gap-[22px]">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-extrabold tracking-tight">Interview history</h1>
          <p className="text-[15px] text-[#5C5852] mt-1.5">
            Full interview details are kept for 90 days, and your last 2 tries of each topic stay for comparison. Your progress summary is kept for 1 year.
          </p>
        </div>
        <div role="group" aria-label="Filter by status" className="flex p-1 rounded-xl bg-[#ECE9E3]">
          {[
            { id: 'all', label: 'All' },
            { id: 'completed', label: 'Completed' },
            { id: 'in_progress', label: 'In progress' }
          ].map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  active ? 'bg-white text-[#141414] shadow-sm font-bold' : 'text-[#5C5852] hover:text-[#141414]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* 2-Column Layout: Table (3 cols) + Selected Review Panel (2 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start">
        {/* Left: Interviews Table */}
        <section aria-label="Your interviews" className="xl:col-span-3 bg-white border border-[#E7E4DE] rounded-[20px] px-6 py-2 min-w-0 shadow-sm">
          <div className="overflow-x-auto">
            <div className="min-w-[580px]">
              {/* Table Head */}
              <div className="grid grid-cols-[2.2fr_1.2fr_1.2fr_1.5fr_1.3fr] gap-3 py-3.5 text-xs font-bold text-[#6B665F] border-b border-[#F0EDE8]">
                <span>Topic</span>
                <span>Started</span>
                <span>Status</span>
                <span>Available until</span>
                <span className="text-right">Actions</span>
              </div>

              {/* Table Rows */}
              {filtered.map((r) => {
                const isSelected = r.id === selectedId;
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelectedId(r.id)}
                    className={`grid grid-cols-[2.2fr_1.2fr_1.2fr_1.5fr_1.3fr] gap-3 py-3.5 px-2.5 -mx-2.5 items-center border-t border-[#F0EDE8] rounded-xl cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#FFF1E6]' : 'hover:bg-[#FBFAF8]'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-[15px] font-bold text-[#141414] truncate">{r.topic}</span>
                      <span className="text-xs text-[#6B665F]">{r.answered}</span>
                    </div>

                    <span className="text-sm text-[#5C5852]">{r.date}</span>

                    <div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          r.key === 'in_progress'
                            ? 'bg-[#FFF1E6] text-[#8A3600]'
                            : 'bg-[#EAF0FF] text-[#2440A8]'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>

                    <span className="text-sm text-[#5C5852]">{r.until}</span>

                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/interview/session?topic=${r.topicId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sm font-bold text-[#2440A8] hover:underline"
                      >
                        {r.action}
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => handleDelete(r.id, e)}
                        aria-label={`Delete ${r.topic} interview`}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#A61B1B] hover:bg-[#FDECEC] transition-colors"
                      >
                        <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 7l16 0"></path>
                          <path d="M10 11l0 6"></path>
                          <path d="M14 11l0 6"></path>
                          <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"></path>
                          <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right: Selected Interview Preview Panel */}
        <aside aria-label="Selected interview" className="xl:col-span-2 bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4 min-w-0 shadow-sm">
          <div className="flex justify-between items-start gap-3">
            <div>
              <span className="text-xs font-bold text-[#6B665F]">{selectedItem?.details?.statusLabel}</span>
              <h2 className="text-[19px] font-bold text-[#141414] mt-1">{selectedItem?.topic}</h2>
            </div>
            <span className="text-[11px] font-bold px-2 py-1 rounded-md bg-[#F0EDE8] text-[#5C5852] shrink-0">
              AI-generated feedback
            </span>
          </div>

          <ol className="flex flex-col gap-2.5 list-none p-0 m-0">
            {selectedItem?.details?.questions.map((item, idx) => (
              <li key={idx} className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
                <span className="text-sm font-bold text-[#141414]">{item.q}</span>
                <span className="text-[13px] text-[#5C5852] leading-relaxed">
                  {item.fb}
                  {item.followUp && (
                    <span className="font-bold text-[#2440A8] ml-1.5">{item.followUp}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>

          <Link
            to={`/interview/session?topic=${selectedItem?.topicId}`}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#141414] text-white font-bold text-sm hover:bg-[#282828] transition-colors"
          >
            <span>Open full review</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l14 0"></path>
              <path d="M13 18l6 -6"></path>
              <path d="M13 6l6 6"></path>
            </svg>
          </Link>
        </aside>
      </div>
    </div>
  );
}
