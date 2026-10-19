import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getHomeData } from '../data/api';
import RiyaAvatar from '../components/RiyaAvatar';

export default function Home() {
  const [data, setData] = useState(getHomeData());

  useEffect(() => {
    setData(getHomeData());
  }, []);

  const user = data.user || { name: 'Aarav Kapoor', initials: 'AK', interviewsLeftToday: 2, dailyInterviewLimit: 3 };
  const unfinished = data.unfinishedInterview;
  const quickTopics = data.quickTopics || [];
  const recentInterviews = data.recentInterviews || [];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user.name ? user.name.split(' ')[0] : 'Learner';

  return (
    <div className="flex flex-col gap-8 w-full">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#141414] m-0">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-[15px] text-[#5C5852] mt-1.5 mb-0">Ready for today's practice?</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFF1E6] border border-[#FFD2AE] text-xs font-semibold text-[#8A3600]">
            <span className="w-2 h-2 rounded-full bg-[#FF6A00]"></span>
            <span>{user.interviewsLeftToday} of {user.dailyInterviewLimit} daily practices left</span>
          </div>

          <Link
            to="/account"
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#E4E0D9] bg-white hover:border-[#D6D1C9] transition text-decoration-none shadow-sm"
          >
            <span className="w-8 h-8 rounded-full bg-[#EAF0FF] text-[#2440A8] flex items-center justify-center font-bold text-xs">
              {user.initials || 'AK'}
            </span>
            <span className="text-sm font-semibold text-[#141414] pr-1">{user.name}</span>
          </Link>
        </div>
      </header>

      {/* Dark Hero Card */}
      <section
        aria-label="Interview practice"
        className="bg-[#141414] text-white rounded-3xl p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 shadow-sm w-full"
      >
        {/* Left Column: Unfinished interview */}
        <div className="flex flex-col gap-4 min-w-0 justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex-none w-[72px] h-[72px] rounded-full border-[3px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC]">
              <RiyaAvatar size={72} />
            </div>
            <div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6A00] text-[#141414]">
                Unfinished interview
              </span>
              <div className="text-[13px] text-[#BDB8B0] mt-1.5">
                Riya saved your place {unfinished?.savedAgo || '2 hours ago'}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white m-0">
              {unfinished?.topic || 'Mutual funds mock interview'}
            </h2>
            <p className="text-[15px] text-[#BDB8B0] mt-1.5 mb-0">
              Question 3 of 5 · started on your phone
            </p>
          </div>

          {/* 5-segment progress bar */}
          <div aria-label="Progress: 2 of 5 questions answered" className="grid grid-cols-5 gap-2 my-1">
            <div className="h-2 rounded-full bg-[#FF6A00]"></div>
            <div className="h-2 rounded-full bg-[#FF6A00]"></div>
            <div className="h-2 rounded-full bg-[#7A4A2A]"></div>
            <div className="h-2 rounded-full bg-[#333333]"></div>
            <div className="h-2 rounded-full bg-[#333333]"></div>
          </div>

          <div>
            <Link
              to="/interview/session?topic=mf"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-[15px] hover:brightness-105 transition"
            >
              Continue interview
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12l14 0" /><path d="M13 18l6 -6" /><path d="M13 6l6 6" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Column: Start a new interview */}
        <div className="flex flex-col gap-4 min-w-0 lg:pl-8 lg:border-l lg:border-[#2E2E2E] justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white m-0">Start a new interview</h2>
            <p className="text-sm text-[#BDB8B0] mt-1.5 mb-0">Pick a topic and Riya takes it from there.</p>
          </div>

          {/* Voice Practice Badge with Microphone Symbol */}
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E]">
            <div className="w-11 h-11 rounded-full bg-[#FF6A00]/20 border border-[#FF6A00]/40 flex items-center justify-center text-[#FF6A00] flex-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-white">Voice & Text Practice</div>
              <div className="text-xs text-[#BDB8B0] mt-0.5">Practise speaking naturally or switch to typing.</div>
            </div>
          </div>

          {/* Dynamic Topic Chips: Each carries its exact topic parameter */}
          <div className="flex flex-wrap gap-2">
            {quickTopics.map((topic) => (
              <Link
                key={topic.id}
                to={`/interview?topic=${topic.id}`}
                className={`px-3.5 py-2 rounded-full text-[13px] transition ${
                  topic.highlight
                    ? 'border border-[#FF6A00] text-[#FFB27A] font-bold hover:bg-[#FF6A00]/10'
                    : 'border border-[#3A3A3A] text-white font-semibold hover:border-[#666666]'
                }`}
              >
                {topic.name}
              </Link>
            ))}
          </div>

          <div>
            <Link
              to="/interview"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border-[1.5px] border-[#FF6A00] text-white font-bold text-[15px] hover:bg-[#FF6A00] hover:text-[#141414] transition"
            >
              Choose a topic and start
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12l14 0" /><path d="M13 18l6 -6" /><path d="M13 6l6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Interviews Table */}
      <section className="bg-white border border-[#E7E4DE] rounded-2xl p-6 lg:p-7 flex flex-col gap-4 shadow-sm w-full">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#141414] m-0">Recent interviews</h2>
          <Link to="/history" className="text-sm font-bold text-[#2440A8] hover:text-[#1A2F7A]">
            View all history
          </Link>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[600px] flex flex-col divide-y divide-[#F0EDE8]">
            {recentInterviews.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[3fr_1.5fr_1fr_1fr] gap-4 py-4 items-center text-sm"
              >
                <span className="font-bold text-[#141414]">{item.topic}</span>
                <span className="text-[#5C5852]">{item.date}</span>
                <div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EAF0FF] text-[#2440A8]">
                    {item.status}
                  </span>
                </div>
                <div className="text-right">
                  <Link to="/interview/session?topic=fs" className="text-xs font-bold text-[#2440A8] hover:underline">
                    View feedback ?
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
