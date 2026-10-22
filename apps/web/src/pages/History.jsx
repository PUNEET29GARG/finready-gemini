import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_ROWS = [
  { id: 1, topic: 'Mutual funds', answered: '3 of 5 questions answered', date: 'Today, 2:30 PM', status: 'In progress', until: 'In 90 days', key: 'progress', isSelected: false },
  { id: 2, topic: 'Financial statements', answered: '5 of 5 questions answered', date: '12 Oct 2026', status: 'Completed', until: '10 Jan 2027', key: 'done', isSelected: true },
  { id: 3, topic: 'Equities and capital markets', answered: '5 of 5 questions answered', date: '10 Oct 2026', status: 'Completed', until: '8 Jan 2027', key: 'done', isSelected: false },
  { id: 4, topic: 'Company valuation', answered: '5 of 5 questions answered', date: '8 Oct 2026', status: 'Completed', until: '6 Jan 2027', key: 'done', isSelected: false }
];

export default function History() {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(2);
  const [rows, setRows] = useState(MOCK_ROWS);

  const filteredRows = rows.filter(r => {
    if (filter === 'all') return true;
    return r.key === filter;
  });

  const handleDelete = (id, topic, e) => {
    e.stopPropagation();
    if (window.confirm(`Delete the ${topic} interview? This cannot be undone.`)) {
      setRows(rows.filter(r => r.id !== id));
      if (selectedId === id) {
        const remaining = rows.filter(r => r.id !== id);
        if (remaining.length > 0) setSelectedId(remaining[0].id);
      }
    }
  };

  const selectedRow = rows.find(r => r.id === selectedId) || rows[0];

  return (
    <div className="flex flex-col gap-6 w-full">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">Interview history</h1>
          <p className="mt-1.5 text-[15px] text-[#5C5852]">
            Full interview details are kept for 90 days, and your last 2 tries of each topic stay for comparison. Your progress summary is kept for 1 year.
          </p>
        </div>
        <div role="group" aria-label="Filter by status" className="flex p-1 rounded-xl bg-[#ECE9E3]">
          {[
            { id: 'all', label: 'All' },
            { id: 'done', label: 'Completed' },
            { id: 'progress', label: 'In Progress' }
          ].map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-colors ${
                filter === f.id ? 'bg-white text-[#141414] shadow-sm' : 'text-[#5C5852] hover:text-[#141414]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start w-full">
        {/* Left Column: Interviews Table (span 3) */}
        <section aria-label="Your interviews" className="xl:col-span-3 bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[2.2fr_1.2fr_1.2fr_1.4fr_1.2fr] gap-3 pb-3 text-xs font-bold text-[#6B665F] border-b border-[#F0EDE8]">
                <span>Topic</span>
                <span>Started</span>
                <span>Status</span>
                <span>Available until</span>
                <span className="text-right">Action</span>
              </div>
              <div className="divide-y divide-[#F0EDE8]">
                {filteredRows.map(r => {
                  const isCurSelected = r.id === selectedId;
                  return (
                    <div
                      key={r.id}
                      onClick={() => setSelectedId(r.id)}
                      className={`grid grid-cols-[2.2fr_1.2fr_1.2fr_1.4fr_1.2fr] gap-3 py-3.5 px-2 items-center rounded-xl cursor-pointer transition-colors ${
                        isCurSelected ? 'bg-[#FFF1E6]' : 'hover:bg-[#FBFAF8]'
                      }`}
                    >
                      <div className="flex flex-col min-w-0 pr-2">
                        <span className="text-[15px] font-bold text-[#141414] truncate">{r.topic}</span>
                        <span className="text-xs text-[#6B665F]">{r.answered}</span>
                      </div>
                      <span className="text-sm text-[#5C5852]">{r.date}</span>
                      <div>
                        <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${
                          r.key === 'progress' ? 'bg-[#FFF1E6] text-[#8A3600]' : 'bg-[#EAF0FF] text-[#2440A8]'
                        }`}>
                          {r.status}
                        </span>
                      </div>
                      <span className="text-sm text-[#5C5852]">{r.until}</span>
                      <div className="flex items-center justify-end gap-2">
                        {r.key === 'progress' ? (
                          <Link to="/interview" className="text-sm font-bold text-[#2440A8] hover:underline">Resume</Link>
                        ) : (
                          <span className="text-sm font-bold text-[#2440A8]">Review</span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => handleDelete(r.id, r.topic, e)}
                          title="Delete interview"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#A61B1B] hover:bg-[#FDECEC] transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Selected Interview Feedback Review Panel (span 2) */}
        <aside aria-label="Selected interview review" className="xl:col-span-2 bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-start gap-3 pb-3 border-b border-[#F0EDE8]">
            <div>
              <span className="text-xs font-bold text-[#6B665F]">{selectedRow?.status} · {selectedRow?.date}</span>
              <h2 className="text-xl font-bold text-[#141414] mt-1">{selectedRow?.topic}</h2>
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded bg-[#F0EDE8] text-[#5C5852]">AI-generated feedback</span>
          </div>

          <ol className="space-y-3">
            <li className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
              <span className="text-sm font-bold text-[#141414]">1. How do the three financial statements connect?</span>
              <span className="text-[13px] text-[#5C5852] leading-relaxed">
                Clear structure. Next time, link net profit to retained earnings explicitly.
              </span>
            </li>
            <li className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#141414]">2. Why can a profitable company run out of cash?</span>
                <span className="text-xs font-bold text-[#2440A8]">+ 1 follow-up</span>
              </div>
              <span className="text-[13px] text-[#5C5852] leading-relaxed">
                Good receivables example. Also mention inventory build-up.
              </span>
            </li>
            <li className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
              <span className="text-sm font-bold text-[#141414]">3. What does negative working capital tell you?</span>
              <span className="text-[13px] text-[#5C5852] leading-relaxed">
                Correct. Add that it can be normal for businesses like large retailers.
              </span>
            </li>
            <li className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
              <span className="text-sm font-bold text-[#141414]">4. How does depreciation affect each statement?</span>
              <span className="text-[13px] text-[#5C5852] leading-relaxed">
                P&L and balance sheet covered. Add the add-back in the cash-flow statement.
              </span>
            </li>
            <li className="p-3.5 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] flex flex-col gap-1">
              <span className="text-sm font-bold text-[#141414]">5. Revenue vs cash from operations?</span>
              <span className="text-[13px] text-[#5C5852] leading-relaxed">
                Strong, well-structured answer.
              </span>
            </li>
          </ol>

          <Link
            to="/interview"
            className="w-full mt-2 py-3 px-4 rounded-xl bg-[#141414] text-white font-bold text-sm text-center hover:bg-black transition-colors"
          >
            Open full review
          </Link>
        </aside>
      </div>
    </div>
  );
}
