import React from 'react';
import { NavLink } from 'react-router-dom';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#141414] font-['Plus_Jakarta_Sans',system-ui,sans-serif] flex">
      {/* Sticky Left Sidebar: stays fixed while scrolling right panel */}
      <aside className="w-[248px] bg-[#141414] text-[#D9D5CE] p-7 flex flex-col justify-between shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="flex flex-col gap-7">
          {/* Brand Header */}
          <div className="flex flex-col items-center gap-3.5 pb-5 border-b border-[#2B2B2B]">
            <img
              src="/logo.png"
              alt="Find My College"
              className="w-[104px] h-auto block"
              onError={(e) => {
                if (!e.currentTarget.dataset.retried) {
                  e.currentTarget.dataset.retried = 'true';
                  e.currentTarget.src = './logo.png';
                }
              }}
            />
            <div className="text-center">
              <div className="text-[22px] font-extrabold text-white tracking-tight leading-tight">FinReady</div>
              <div className="text-xs text-[#A8A39B] mt-1">Finance interview practice</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1.5" aria-label="Main Navigation">
            <NavLink
              to="/home"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FF6A00] text-[#141414] font-bold'
                    : 'text-[#D9D5CE] hover:text-white hover:bg-[#1E1E1E]'
                }`
              }
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l-2 0l9 -9l9 9l-2 0"></path>
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"></path>
                <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"></path>
              </svg>
              <span>Home</span>
            </NavLink>

            <NavLink
              to="/interview"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FF6A00] text-[#141414] font-bold'
                    : 'text-[#D9D5CE] hover:text-white hover:bg-[#1E1E1E]'
                }`
              }
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z"></path>
                <path d="M5 10a7 7 0 0 0 14 0"></path>
                <path d="M8 21l8 0"></path>
                <path d="M12 17l0 4"></path>
              </svg>
              <span>Interview practice</span>
            </NavLink>

            <NavLink
              to="/history"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FF6A00] text-[#141414] font-bold'
                    : 'text-[#D9D5CE] hover:text-white hover:bg-[#1E1E1E]'
                }`
              }
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8l0 4l2 2"></path>
                <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"></path>
              </svg>
              <span>History</span>
            </NavLink>

            <NavLink
              to="/account"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#FF6A00] text-[#141414] font-bold'
                    : 'text-[#D9D5CE] hover:text-white hover:bg-[#1E1E1E]'
                }`
              }
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"></path>
                <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
              </svg>
              <span>Account</span>
            </NavLink>
          </nav>
        </div>

        {/* Sign Out */}
        <div className="pt-6 border-t border-[#2B2B2B]">
          <button
            type="button"
            onClick={() => alert('Sign out')}
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border border-[#2E2E2E] bg-[#1E1E1E] text-[#D9D5CE] text-[15px] font-medium hover:bg-[#282828] transition-colors"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"></path>
              <path d="M9 12h12l-3 -3"></path>
              <path d="M18 15l3 -3"></path>
            </svg>
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-8 lg:p-10 max-w-[1400px]">
        {children}
      </main>
    </div>
  );
}
