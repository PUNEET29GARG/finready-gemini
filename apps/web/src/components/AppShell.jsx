import React from 'react';
import { NavLink, Link, useNavigate, Outlet } from 'react-router-dom';

export default function AppShell() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('finready_user');
    navigate('/signin');
  };

  return (
    <div className="flex min-h-screen bg-[#F6F5F2] font-['Plus_Jakarta_Sans',sans-serif] text-[#141414]">
      {/* Sticky Sidebar */}
      <nav aria-label="Main" className="w-[248px] min-w-[248px] bg-[#141414] text-[#D9D5CE] flex flex-col p-7 gap-7 shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="flex flex-col items-center gap-3.5 pb-5 border-b border-[#2B2B2B]">
          <img src="/logo.png" alt="Find My College" className="w-[92px] h-auto block" />
          <div className="text-center">
            <div className="text-[22px] font-extrabold text-white tracking-tight">FinReady</div>
            <div className="text-xs text-[#A8A39B] mt-0.5">Finance interview practice</div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 flex-1">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                isActive
                  ? 'bg-[#FF6A00] text-[#141414] font-bold'
                  : 'text-[#D9D5CE] font-medium hover:bg-[#1E1E1E]'
              }`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M5 12l-2 0l9-9l9 9l-2 0" />
              <path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              <path d="M9 21v-6a2 2 0 012-2h2a2 2 0 012 2v6" />
            </svg>
            Home
          </NavLink>

          <NavLink
            to="/interview-setup"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                isActive
                  ? 'bg-[#FF6A00] text-[#141414] font-bold'
                  : 'text-[#D9D5CE] font-medium hover:bg-[#1E1E1E]'
              }`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M9 5a3 3 0 016 0v5a3 3 0 01-6 0z" />
              <path d="M5 10a7 7 0 0014 0" />
              <path d="M8 21l8 0" />
              <path d="M12 17l0 4" />
            </svg>
            Interview practice
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                isActive
                  ? 'bg-[#FF6A00] text-[#141414] font-bold'
                  : 'text-[#D9D5CE] font-medium hover:bg-[#1E1E1E]'
              }`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M12 8v4l2 2" />
              <path d="M3.05 11a9 9 0 11.5 4m-.5 5v-5h5" />
            </svg>
            History
          </NavLink>

          <NavLink
            to="/account"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                isActive
                  ? 'bg-[#FF6A00] text-[#141414] font-bold'
                  : 'text-[#D9D5CE] font-medium hover:bg-[#1E1E1E]'
              }`
            }
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M8 7a4 4 0 108 0a4 4 0 00-8 0" />
              <path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
            </svg>
            Account
          </NavLink>
        </div>

        <div className="mt-auto">
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border border-[#2E2E2E] bg-[#1E1E1E] text-[#D9D5CE] text-[15px] font-medium hover:bg-[#252525] transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M14 8v-2a2 2 0 00-2-2h-7a2 2 0 00-2 2v12a2 2 0 002 2h7a2 2 0 002-2v-2" />
              <path d="M9 12h12l-3-3" />
              <path d="M18 15l3-3" />
            </svg>
            Sign out
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-8 pb-12 flex flex-col gap-6 w-full">
        <Outlet />
      </main>
    </div>
  );
}
