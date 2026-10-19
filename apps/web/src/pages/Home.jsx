import React from 'react';
import { Link } from 'react-router-dom';
import { getHomeData } from '../data/api';
import RiyaAvatar from '../components/RiyaAvatar';

export default function Home() {
  const homeData = getHomeData() || {};
  const user = homeData.user || { name: 'Aarav Kapoor', initials: 'AK', interviewsLeftToday: 3, dailyInterviewLimit: 5 };
  const unfinished = homeData.unfinishedInterview;
  const quickTopics = homeData.quickTopics || [];
  const recentInterviews = homeData.recentInterviews || [];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user.name ? user.name.split(' ')[0] : 'Learner';
  const totalQuestions = unfinished?.totalQuestions || 5;
  const currentQuestion = unfinished?.currentQuestion || 3;

  return (
    <div className="flex flex-col gap-6 max-w-6xl">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">
            {getGreeting()}, {firstName}
          </h1>
          <p className="text-[15px] text-[#5C5852] mt-1">Ready for today's practice?</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Daily limit indicator */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF1E6] border border-[#FFD2AE] text-xs font-semibold text-[#8A3600]">
            <span className="w-2 h-2 rounded-full bg-[#FF6A00]"></span>
            <span>{user.interviewsLeftToday} of {user.dailyInterviewLimit} daily practices left</span>
          </div>

          {/* Account pill */}
          <Link
            to="/account"
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#E4E0D9] bg-white hover:border-[#D6D1C9] transition text-decoration-none"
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
        className="bg-[#141414] text-white rounded-3xl p-7 grid grid-cols-1 lg:grid-cols-2 gap-7 shadow-sm"
      >
        {/* Left column: Resume or Start banner */}
        <div className="flex flex-col gap-4 min-w-0 justify-between">
          {unfinished ? (
            <>
              <div className="flex items-center gap-3.5">
                <div className="flex-none w-[72px] h-[72px] rounded-full border-[3px] border-[#FF6A00] overflow-hidden bg-[#FFE3CC]">
                  <RiyaAvatar size={72} />
                </div>
                <div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FF6A00] text-[#141414]">
                    Unfinished interview
                  </span>
                  <div className="text-[13px] text-[#BDB8B0] mt-1.5">
                    Riya saved your place {unfinished.savedAgo || 'recently'}
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-white m-0">
                  {unfinished.topic || 'Mutual funds mock interview'}
                </h2>
                <p className="text-[15px] text-[#BDB8B0] mt-1.5 mb-0">
                  Question {currentQuestion} of {totalQuestions} · started on {unfinished.startedOn || 'your device'}
                </p>
              </div>

              {/* 5-segment progress bar */}
              <div
                aria-label={`Progress: ${currentQuestion - 1} of ${totalQuestions} questions answered`}
                className="grid grid-cols-5 gap-2 my-1"
              >
                {Array.from({ length: totalQuestions }).map((_, i) => {
                  let bg = 'bg-[#333333]';
                  if (i < currentQuestion - 1) {
                    bg = 'bg-[#FF6A00]';
                  } else if (i === currentQuestion - 1) {
                    bg = 'bg-[#7A4A2A]';
                  }
                  return <div key={i} className={`h-2 rounded-full ${bg}`} />;
                })}
              </div>

              <div>
                <Link
                  to="/interview"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-[15px] hover:brightness-105 transition"
                >
                  Continue interview
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M5 12l14 0" />
                    <path d="M13 18l6 -6" />
                    <path d="M13 6l6 6" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-extrabold text-white">Start your first interview</h2>
              <p className="text-sm text-[#BDB8B0]">Pick any banking or finance topic to practise with Riya.</p>
              <Link
                to="/interview"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6A00] text-[#141414] font-bold text-sm w-fit"
              >
                Choose topic & start
              </Link>
            </div>
          )}
        </div>

        {/* Right column: Start a new interview */}
        <div className="flex flex-col gap-3.5 min-w-0 lg:pl-7 lg:border-l lg:border-[#2E2E2E] justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white m-0">Start a new interview</h2>
            <p className="text-sm text-[#BDB8B0] mt-1.5 mb-0">Pick a topic and Riya takes it from there.</p>
          </div>

          <div className="flex flex-wrap gap-2 my-2">
            {quickTopics.map((topic) => (
              <Link
                key={topic.id}
                to="/interview"
                className={`px-3.5 py-2 rounded-full text-[13px] transition ${
                  topic.highlight
                    ? 'border border-[#FF6A00] text-[#FFB27A] font-bold hover:bg-[#FF6A00]/10'
                    : 'border border-[#3A3A3A] text-white font-semibold hover:border-[#666666]'
                }`}
              >
                {topic.name}
              </Link>
            ))}
            <Link
              to="/interview"
              className="px-3.5 py-2 rounded-full text-[13px] text-[#FFB27A] font-bold hover:underline"
            >
              All topics ?
            </Link>
          </div>

          <div>
            <Link
              to="/interview"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border-[1.5px] border-[#FF6A00] text-white font-bold text-[15px] hover:bg-[#FF6A00] hover:text-[#141414] transition"
            >
              Choose a topic and start
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12l14 0" />
                <path d="M13 18l6 -6" />
                <path d="M13 6l6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Interviews Section */}
      <section className="bg-white border border-[#E7E4DE] rounded-2xl p-6 flex flex-col gap-3 shadow-sm">
        <div className="flex items-center justify-between gap-3 mb-1">
          <h2 className="text-lg font-bold text-[#141414] m-0">Recent interviews</h2>
          <Link to="/history" className="text-sm font-bold text-[#2440A8] hover:text-[#1A2F7A]">
            View all history
          </Link>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[500px] flex flex-col">
            {recentInterviews.length > 0 ? (
              recentInterviews.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[2fr_1fr_1fr] gap-4 py-3.5 border-t border-[#F0EDE8] items-center text-sm"
                >
                  <span className="font-bold text-[#141414]">{item.topic}</span>
                  <span className="text-[#5C5852]">{item.date}</span>
                  <div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#EAF0FF] text-[#2440A8]">
                      {item.status || 'Completed'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#5C5852] py-4 text-center">No past interviews yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
