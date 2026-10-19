import React, { useState } from 'react';

export default function Account() {
  const [displayName, setDisplayName] = useState(
    () => localStorage.getItem('finready_user_name') || 'Aarav Kapoor'
  );
  const [weeklyGoal, setWeeklyGoal] = useState(5);
  const [answerMode, setAnswerMode] = useState('Speak');
  const [readAloud, setReadAloud] = useState(true);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = () => {
    localStorage.setItem('finready_user_name', displayName);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  return (
    <div className="flex flex-col gap-[22px]">
      {/* Header */}
      <header>
        <h1 className="text-[30px] font-extrabold tracking-tight">Account</h1>
        <p className="text-[15px] text-[#5C5852] mt-1.5">Your profile, preferences and data.</p>
      </header>

      {/* 2x2 Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        {/* Card 1: Profile */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4.5 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="w-16 h-16 rounded-full bg-[#EAF0FF] text-[#2440A8] flex items-center justify-center font-extrabold text-[22px] shrink-0">
              AK
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-[#141414] m-0">{displayName}</h2>
              <p className="text-sm text-[#5C5852] mt-0.5 m-0">aarav.kapoor@example.com</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="display-name" className="text-[13px] font-semibold text-[#5C5852]">
              Display name
            </label>
            <input
              id="display-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="p-3 rounded-xl border border-[#E4E0D9] text-[15px] text-[#141414] focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-semibold text-[#5C5852]">Sign-in methods</span>
            <div className="flex justify-between items-center p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8]">
              <span className="text-sm font-semibold text-[#141414]">Email one-time code</span>
              <span className="text-xs font-bold text-[#1F6B45]">Active</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8]">
              <span className="text-sm font-semibold text-[#141414]">Google</span>
              <span className="text-xs font-bold text-[#1F6B45]">Connected</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSave}
              className="py-2.5 px-5 rounded-xl bg-[#FF6A00] text-[#141414] font-bold text-sm hover:bg-[#E55F00] transition-colors"
            >
              Save profile changes
            </button>
            {savedMsg && <span className="text-xs font-bold text-[#1F6B45]">Saved!</span>}
          </div>
        </section>

        {/* Card 2: Preferences */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-4 shadow-sm">
          <h2 className="text-[19px] font-bold text-[#141414] m-0">Preferences</h2>

          <div className="flex flex-col gap-2">
            <label htmlFor="answer-mode" className="text-[13px] font-semibold text-[#5C5852]">
              Default answer mode
            </label>
            <select
              id="answer-mode"
              value={answerMode}
              onChange={(e) => setAnswerMode(e.target.value)}
              className="p-3 rounded-xl border border-[#E4E0D9] bg-white text-[15px] text-[#141414] focus:outline-none focus:border-[#FF6A00]"
            >
              <option value="Speak">Speak</option>
              <option value="Type">Type</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="weekly-goal" className="text-[13px] font-semibold text-[#5C5852]">
              Weekly goal (interviews per week)
            </label>
            <div className="flex items-center gap-2.5">
              <input
                id="weekly-goal"
                type="number"
                min="1"
                max="14"
                value={weeklyGoal}
                onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                className="w-24 p-3 rounded-xl border border-[#E4E0D9] text-[15px] text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
              <span className="text-[13px] text-[#5C5852]">Set any number from 1 to 14. You can also change it on Home.</span>
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FBFAF8] border border-[#F0EDE8] cursor-pointer">
            <span className="text-sm font-semibold text-[#141414]">Read questions aloud automatically</span>
            <input
              type="checkbox"
              checked={readAloud}
              onChange={(e) => setReadAloud(e.target.checked)}
              className="w-5 h-5 accent-[#FF6A00]"
            />
          </label>
        </section>

        {/* Card 3: Your Data */}
        <section className="bg-white border border-[#E7E4DE] rounded-[20px] p-6 flex flex-col gap-3.5 shadow-sm">
          <h2 className="text-[19px] font-bold text-[#141414] m-0">Your data</h2>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3.5 rounded-xl bg-[#FFF1E6] flex flex-col gap-1">
              <span className="text-xs font-bold text-[#8A3600]">Interviews</span>
              <span className="text-lg font-extrabold text-[#141414]">90 days</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#EAF0FF] flex flex-col gap-1">
              <span className="text-xs font-bold text-[#2440A8]">Chats & notes</span>
              <span className="text-lg font-extrabold text-[#141414]">30 days</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F0EDE8] flex flex-col gap-1">
              <span className="text-xs font-bold text-[#3A3733]">Voice audio</span>
              <span className="text-lg font-extrabold text-[#141414]">Never saved</span>
            </div>
          </div>

          <p className="text-sm text-[#5C5852] leading-relaxed m-0">
            We keep the text of your answers, feedback and chats so you can review them. You can delete any interview or chat yourself.
          </p>

          <a href="#privacy" className="text-sm font-bold text-[#2440A8] hover:underline">
            Read the privacy notice
          </a>
        </section>

        {/* Card 4: Delete Account */}
        <section className="bg-white border-2 border-[#F2C4C4] rounded-[20px] p-6 flex flex-col gap-3 shadow-sm">
          <h2 className="text-[19px] font-bold text-[#A61B1B] m-0">Delete account</h2>
          <p className="text-sm text-[#3A3733] leading-relaxed m-0">
            This permanently deletes your profile, interviews, chats and study notes. It cannot be undone.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => alert('Account deletion requested')}
              className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border-2 border-[#A61B1B] bg-white text-[#A61B1B] font-bold text-sm hover:bg-[#FDECEC] transition-colors"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7l16 0"></path>
                <path d="M10 11l0 6"></path>
                <path d="M14 11l0 6"></path>
                <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"></path>
                <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"></path>
              </svg>
              <span>Delete my account</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
