import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Account() {
  const [displayName, setDisplayName] = useState('Aarav Kapoor');
  const [answerMode, setAnswerMode] = useState('Speak');
  const [weeklyGoal, setWeeklyGoal] = useState(5);
  const [readAloud, setReadAloud] = useState(true);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">Account</h1>
        <p className="mt-1.5 text-[15px] text-[#5C5852]">Your profile, preferences and data.</p>
      </header>

      {/* 2x2 Grid spanning full width */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start w-full">
        {/* Card 1: Profile */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="w-16 h-16 rounded-full bg-[#EAF0FF] text-[#2440A8] flex items-center justify-center font-extrabold text-xl shrink-0">
              AK
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-[#141414]">{displayName}</h2>
              <p className="text-sm text-[#5C5852] mt-0.5">aarav.kapoor@example.com</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="display-name" className="text-xs font-semibold text-[#5C5852]">Display name</label>
              <input
                id="display-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="p-3 rounded-xl border border-[#E4E0D9] text-[15px] text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-[#5C5852]">Sign-in methods</span>
              <div className="flex justify-between items-center p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8]">
                <span className="text-sm font-semibold text-[#141414]">Email one-time code (OTP)</span>
                <span className="text-xs font-bold text-[#1F6B45]">Active</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8]">
                <span className="text-sm font-semibold text-[#141414]">Google account</span>
                <span className="text-xs font-bold text-[#1F6B45]">Connected</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-1 py-3 px-5 rounded-xl bg-[#FF6A00] text-[#141414] font-bold text-sm hover:bg-[#E55F00] transition-colors self-start"
            >
              {savedMessage ? 'Profile saved' : 'Save profile changes'}
            </button>
          </form>
        </section>

        {/* Card 2: Preferences */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[#141414]">Preferences</h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="answer-mode" className="text-xs font-semibold text-[#5C5852]">Default answer mode</label>
            <select
              id="answer-mode"
              value={answerMode}
              onChange={(e) => setAnswerMode(e.target.value)}
              className="p-3 rounded-xl border border-[#E4E0D9] text-[15px] text-[#141414] bg-white focus:outline-none focus:border-[#FF6A00]"
            >
              <option>Speak</option>
              <option>Type</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="weekly-goal" className="text-xs font-semibold text-[#5C5852]">Weekly goal (interviews per week)</label>
            <div className="flex items-center gap-3">
              <input
                id="weekly-goal"
                type="number"
                min="1"
                max="14"
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                className="w-24 p-3 rounded-xl border border-[#E4E0D9] text-[15px] text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
              <span className="text-xs text-[#5C5852]">Set any number from 1 to 14. You can also change it on Home.</span>
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] cursor-pointer mt-1">
            <span className="text-sm font-semibold text-[#141414]">Read questions aloud automatically</span>
            <input
              type="checkbox"
              checked={readAloud}
              onChange={(e) => setReadAloud(e.target.checked)}
              className="w-5 h-5 accent-[#FF6A00] cursor-pointer"
            />
          </label>
        </section>

        {/* Card 3: Your Data */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 shadow-sm flex flex-col gap-3.5">
          <h2 className="text-lg font-bold text-[#141414]">Your data</h2>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-[#FFF1E6] flex flex-col gap-1">
              <span className="text-[11px] font-bold text-[#8A3600]">Interviews</span>
              <span className="text-base font-extrabold text-[#141414]">90 days</span>
            </div>
            <div className="p-3 rounded-xl bg-[#EAF0FF] flex flex-col gap-1">
              <span className="text-[11px] font-bold text-[#2440A8]">Chats and notes</span>
              <span className="text-base font-extrabold text-[#141414]">30 days</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F0EDE8] flex flex-col gap-1">
              <span className="text-[11px] font-bold text-[#3A3733]">Voice recordings</span>
              <span className="text-base font-extrabold text-[#141414]">Never saved</span>
            </div>
          </div>
          <p className="text-[13px] text-[#5C5852] leading-relaxed">
            We keep the text of your answers, feedback and chats so you can review them. You can delete any interview or chat yourself.
          </p>
          <Link to="/privacy" className="text-sm font-bold text-[#2440A8] hover:underline self-start">
            Read the privacy notice
          </Link>
        </section>

        {/* Card 4: Delete Account */}
        <section className="bg-white border border-[#F2C4C4] rounded-[20px] p-6 shadow-sm flex flex-col gap-3">
          <h2 className="text-lg font-bold text-[#A61B1B]">Delete account</h2>
          <p className="text-[13px] text-[#3A3733] leading-relaxed">
            This permanently deletes your profile, interviews, chats and study notes. It cannot be undone.
          </p>
          <div>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Are you sure you want to delete your account? All interviews and notes will be permanently erased.')) {
                  alert('Account deletion initiated.');
                }
              }}
              className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-[#A61B1B] bg-white text-[#A61B1B] text-sm font-bold hover:bg-[#FDECEC] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
              </svg>
              Delete my account
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
