import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const SESSION_DATA = {
  mf: {
    topicName: 'Mutual funds',
    title: 'Mutual funds mock interview',
    qNum: 3,
    totalQ: 5,
    currentQuestion: "What is an expense ratio, and how does it affect a mutual fund investor's returns?",
    previousFeedback: {
      qNum: 2,
      topic: 'Open-ended vs close-ended mutual funds',
      whatWentWell: [
        'You explained that open-ended funds let investors buy and redeem units at any time at NAV.',
        'You mentioned that close-ended funds have a fixed maturity date.'
      ],
      toMakeStronger: [
        'Add that close-ended units are listed on a stock exchange after the NFO, so you usually exit by selling to another investor.',
        'Name liquidity as the practical trade-off an interviewer is looking for.'
      ],
      followUp: 'Why might a close-ended fund trade at a discount to its NAV?'
    }
  },
  fs: {
    topicName: 'Financial statements',
    title: 'Financial statements mock interview',
    qNum: 3,
    totalQ: 5,
    currentQuestion: 'How does a 10 rupee increase in depreciation flow through the income statement, balance sheet, and cash flow statement?',
    previousFeedback: {
      qNum: 2,
      topic: 'Three financial statements and their linkage',
      whatWentWell: [
        'You identified net income flowing into retained earnings accurately.',
        'You noted cash from operating activities matching the cash balance.'
      ],
      toMakeStronger: [
        'Explicitly state working capital formula changes in operating cash flow.'
      ],
      followUp: 'Why can a company be profitable yet experience negative operating cash flow?'
    }
  },
  val: {
    topicName: 'Company valuation',
    title: 'Company valuation mock interview',
    qNum: 3,
    totalQ: 5,
    currentQuestion: 'What are the main valuation methodologies used in investment banking, and when would you use each?',
    previousFeedback: {
      qNum: 2,
      topic: 'Enterprise Value vs Equity Value',
      whatWentWell: [
        'You defined Enterprise Value as the core operating value accurately.'
      ],
      toMakeStronger: [
        'Be sure to mention preferred stock and minority interest when bridging from equity value.'
      ],
      followUp: 'Why do we subtract cash when calculating Enterprise Value?'
    }
  },
  eq: {
    topicName: 'Equities and capital markets',
    title: 'Equities and capital markets mock interview',
    qNum: 3,
    totalQ: 5,
    currentQuestion: 'What is the book-building process in an IPO, and how is the cut-off price determined?',
    previousFeedback: {
      qNum: 2,
      topic: 'Primary vs secondary markets',
      whatWentWell: [
        'You highlighted that capital goes directly to the issuing company in the primary market.'
      ],
      toMakeStronger: [
        'Mention the role of merchant bankers and institutional investors.'
      ],
      followUp: 'What role does an anchor investor play in an Indian IPO?'
    }
  }
};

export default function InterviewSession() {
  const [searchParams] = useSearchParams();
  const topicId = searchParams.get('topic') || 'mf';
  const config = SESSION_DATA[topicId] || SESSION_DATA['mf'];

  const [mode, setMode] = useState('speak');
  const [answer, setAnswer] = useState(
    "An expense ratio is the yearly fee a fund charges, shown as a percentage of the money it manages. It covers fund management and running costs. It is taken out of the fund's assets, so the NAV already reflects it, and over many years a higher expense ratio means noticeably lower returns for the investor."
  );

  return (
    <div className="flex flex-col gap-[22px]">
      {/* Top Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Link
            to="/interview"
            aria-label="Back to interview setup"
            className="w-11 h-11 rounded-xl border border-[#E4E0D9] bg-white text-[#141414] flex items-center justify-center hover:bg-[#F6F5F2] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6l6 6"></path>
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#141414]">{config.title}</h1>
            <p className="text-sm text-[#5C5852] mt-1">
              Question {config.qNum} of {config.totalQ} · you can leave any time, progress is saved
            </p>
          </div>
        </div>

        <div role="status" className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E4E0D9] text-[13px] font-semibold text-[#1F6B45]">
          <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
            <path d="M9 12l2 2l4 -4"></path>
          </svg>
          <span>All progress saved</span>
        </div>
      </header>

      {/* 5-Segment Progress Bar */}
      <div aria-label={`Progress: question ${config.qNum} of ${config.totalQ}`} className="grid grid-cols-5 gap-2">
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#FF6A00]"></div>
          <span className="text-xs text-[#6B665F]">Q1 · done</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#FF6A00]"></div>
          <span className="text-xs text-[#6B665F]">Q2 · done + follow-up</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#141414]"></div>
          <span className="text-xs font-bold text-[#141414]">Q3 · now</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#E4E0D9]"></div>
          <span className="text-xs text-[#6B665F]">Q4</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="h-1.5 rounded-full bg-[#E4E0D9]"></div>
          <span className="text-xs text-[#6B665F]">Q5</span>
        </div>
      </div>

      {/* Main Grid: 2 Cols Left, 1 Col Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Left Column (span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-5 min-w-0">
          {/* Riya Hero Card */}
          <section className="bg-[#141414] text-white rounded-[20px] p-8 flex flex-wrap gap-8 items-center shadow-sm">
            <div className="flex-none flex flex-col items-center gap-3">
              {/* 220px Riya Avatar */}
              <div className="w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] rounded-full border-[5px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC] box-border">
                <svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Riya, the AI interviewer" className="block">
                  <rect x="0" y="0" width="200" height="200" fill="#FFE3CC"></rect>
                  <path d="M50 96c0-44 24-62 50-62s50 18 50 62v40H50z" fill="#2A1A14"></path>
                  <path d="M30 200c4-38 30-54 70-54s66 16 70 54z" fill="#1E2A5A"></path>
                  <rect x="87" y="118" width="26" height="36" rx="11" fill="#C98B6B"></rect>
                  <path d="M82 148l18 30l18-30z" fill="#FF6A00"></path>
                  <path d="M70 152l30 46l-38-8z" fill="#2A3A78"></path>
                  <path d="M130 152l-30 46l38-8z" fill="#2A3A78"></path>
                  <ellipse cx="100" cy="94" rx="34" ry="40" fill="#D9A07F"></ellipse>
                  <ellipse cx="66" cy="98" rx="6" ry="9" fill="#C98B6B"></ellipse>
                  <ellipse cx="134" cy="98" rx="6" ry="9" fill="#C98B6B"></ellipse>
                  <path d="M64 88c2-28 20-42 40-40c18 2 32 14 32 36c-14-12-32-18-48-14c-10 2-18 8-24 18z" fill="#2A1A14"></path>
                  <path d="M80 89q7-5 14 0" stroke="#2A1A14" strokeWidth="3" fill="none" strokeLinecap="round"></path>
                  <path d="M106 89q7-5 14 0" stroke="#2A1A14" strokeWidth="3" fill="none" strokeLinecap="round"></path>
                  <ellipse cx="87" cy="99" rx="3.5" ry="4.5" fill="#2A1A14"></ellipse>
                  <ellipse cx="113" cy="99" rx="3.5" ry="4.5" fill="#2A1A14"></ellipse>
                  <circle cx="80" cy="112" r="6" fill="#E8957A" opacity="0.55"></circle>
                  <circle cx="120" cy="112" r="6" fill="#E8957A" opacity="0.55"></circle>
                  <path d="M88 116q12 10 24 0" stroke="#8A3E2A" strokeWidth="3" fill="none" strokeLinecap="round"></path>
                  <circle cx="66" cy="110" r="3" fill="#FF6A00"></circle>
                  <circle cx="134" cy="110" r="3" fill="#FF6A00"></circle>
                </svg>
              </div>

              {/* Sound Wave Indicator */}
              <div role="status" className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#232323]">
                <span aria-hidden="true" className="flex items-center gap-0.5 h-[18px]">
                  <span className="w-[3px] h-[6px] rounded-full bg-[#FF6A00]"></span>
                  <span className="w-[3px] h-[14px] rounded-full bg-[#FF6A00]"></span>
                  <span className="w-[3px] h-[18px] rounded-full bg-[#FF6A00]"></span>
                  <span className="w-[3px] h-[10px] rounded-full bg-[#FF6A00]"></span>
                  <span className="w-[3px] h-[16px] rounded-full bg-[#FF6A00]"></span>
                  <span className="w-[3px] h-[7px] rounded-full bg-[#FF6A00]"></span>
                </span>
                <span className="text-[13px] font-bold">Riya is asking</span>
              </div>
              <span className="text-xs font-semibold text-[#A8A39B]">Riya · your AI interviewer</span>
            </div>

            <div className="flex-1 min-w-[280px] flex flex-col gap-4">
              <span className="text-[13px] font-bold text-[#FF8A3D]">Question {config.qNum}</span>
              <p className="text-2xl font-bold leading-snug tracking-tight m-0">{config.currentQuestion}</p>
              <div className="flex flex-wrap gap-2.5 items-center">
                <button
                  type="button"
                  onClick={() => alert('Playing question audio')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#3A3A3A] bg-[#222222] text-white text-sm font-semibold hover:bg-[#2C2C2C]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 8a5 5 0 0 1 0 8"></path>
                    <path d="M17.7 5a9 9 0 0 1 0 14"></path>
                    <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"></path>
                  </svg>
                  <span>Play question again</span>
                </button>
                <span className="text-[13px] text-[#A8A39B]">The question is also read aloud.</span>
              </div>
            </div>
          </section>

          {/* Your Answer Card */}
          <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[19px] font-bold m-0">Your answer</h2>
              <div role="group" aria-label="Answer mode" className="flex p-1 rounded-xl bg-[#F0EDE8]">
                <button
                  type="button"
                  onClick={() => setMode('speak')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm transition-colors ${
                    mode === 'speak' ? 'bg-white text-[#141414] font-bold shadow-sm' : 'text-[#5C5852] font-semibold'
                  }`}
                >
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z"></path>
                    <path d="M5 10a7 7 0 0 0 14 0"></path>
                    <path d="M8 21l8 0"></path>
                    <path d="M12 17l0 4"></path>
                  </svg>
                  <span>Speak</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('type')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm transition-colors ${
                    mode === 'type' ? 'bg-white text-[#141414] font-bold shadow-sm' : 'text-[#5C5852] font-semibold'
                  }`}
                >
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 8a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z"></path>
                    <path d="M6 10l0 .01"></path>
                    <path d="M10 10l0 .01"></path>
                    <path d="M14 10l0 .01"></path>
                    <path d="M18 10l0 .01"></path>
                    <path d="M10 14l4 0"></path>
                  </svg>
                  <span>Type</span>
                </button>
              </div>
            </div>

            {mode === 'speak' && (
              <div className="flex flex-wrap items-center gap-3.5 p-3.5 sm:px-4 rounded-xl bg-[#FFF1E6]">
                <button
                  type="button"
                  aria-label="Record again"
                  className="w-13 h-13 rounded-full bg-[#FF6A00] text-[#141414] flex items-center justify-center hover:bg-[#E55F00] shrink-0"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z"></path>
                    <path d="M5 10a7 7 0 0 0 14 0"></path>
                    <path d="M8 21l8 0"></path>
                    <path d="M12 17l0 4"></path>
                  </svg>
                </button>
                <div className="flex-1 min-w-[220px]">
                  <div className="text-sm font-bold text-[#8A3600]">Recording stopped · 0:42</div>
                  <div className="text-[13px] text-[#5C5852] mt-0.5">Check the text below and fix anything the microphone misheard.</div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor="answer" className="text-[13px] font-semibold text-[#5C5852]">
                {mode === 'speak' ? 'Transcript (you can edit it)' : 'Type your answer'}
              </label>
              <textarea
                id="answer"
                rows={6}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full p-4 rounded-xl border border-[#E4E0D9] bg-[#FBFAF8] text-[15px] leading-relaxed text-[#141414] focus:outline-none focus:border-[#FF6A00] resize-y"
              />
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3">
              <span className="text-[13px] text-[#6B665F]">
                Microphone and playback are working. You can switch to typing at any time.
              </span>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setAnswer('')}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#E4E0D9] bg-white text-[#141414] font-bold text-sm hover:bg-[#F6F5F2]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"></path>
                    <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"></path>
                  </svg>
                  <span>Start over</span>
                </button>
                <button
                  type="button"
                  onClick={() => alert('Answer submitted')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-sm hover:bg-[#E55F00] shadow-sm"
                >
                  <span>Submit answer</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l14 0"></path>
                    <path d="M13 18l6 -6"></path>
                    <path d="M13 6l6 6"></path>
                  </svg>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Feedback on Previous Question */}
        <aside aria-label="Feedback on the previous question" className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4.5 min-w-0 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center gap-2">
              <span className="text-[13px] font-bold text-[#6B665F]">Feedback · question {config.previousFeedback.qNum}</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#F0EDE8] text-[#5C5852]">AI-generated</span>
            </div>
            <h2 className="text-[17px] font-bold leading-snug m-0 text-[#141414]">{config.previousFeedback.topic}</h2>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold text-[#1F6B45] m-0">What went well</h3>
            <ul className="m-0 pl-4.5 text-sm leading-relaxed text-[#3A3733] flex flex-col gap-1.5 list-disc">
              {config.previousFeedback.whatWentWell.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-bold text-[#B34700] m-0">To make it stronger</h3>
            <ul className="m-0 pl-4.5 text-sm leading-relaxed text-[#3A3733] flex flex-col gap-1.5 list-disc">
              {config.previousFeedback.toMakeStronger.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 sm:p-4 rounded-xl bg-[#EAF0FF] flex flex-col gap-1.5">
            <span className="text-xs font-bold text-[#2440A8]">Follow-up you answered</span>
            <p className="text-sm leading-snug text-[#1A2F7A] m-0">{config.previousFeedback.followUp}</p>
          </div>

          <Link to="/history" className="text-sm font-bold text-[#2440A8] hover:underline mt-1">
            See all feedback so far
          </Link>
        </aside>
      </div>
    </div>
  );
}
