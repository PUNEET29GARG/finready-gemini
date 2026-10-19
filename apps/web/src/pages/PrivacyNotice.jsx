import React from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyNotice() {
  return (
    <div className="min-h-screen bg-[#F6F5F2] p-6 sm:p-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#141414]">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E7E4DE]">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Find My College"
              className="w-10 h-auto"
              onError={(e) => {
                if (!e.currentTarget.dataset.retried) {
                  e.currentTarget.dataset.retried = 'true';
                  e.currentTarget.src = './logo.png';
                }
              }}
            />
            <span className="text-xl font-extrabold text-[#141414]">FinReady</span>
          </div>
          <Link
            to="/home"
            className="text-sm font-bold text-[#2440A8] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-[#E7E4DE] rounded-[24px] p-8 sm:p-10 shadow-sm space-y-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#141414]">Privacy Notice</h1>
            <p className="text-sm text-[#5C5852] mt-2">
              Last updated: October 2026 · Find My College Brand Standards
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141414]">1. Data Retention Policy (DEC-053)</h2>
            <p className="text-[15px] text-[#3A3733] leading-relaxed">
              We retain full interview transcripts, feedback, and answers for 90 days. For each practice topic, your last 2 attempts remain saved for side-by-side comparison so you can track your progress over time. A lightweight summary of your overall practice counts is kept for 1 year.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141414]">2. Audio & Voice Recordings Policy</h2>
            <p className="text-[15px] text-[#3A3733] leading-relaxed">
              FinReady converts your spoken responses to text directly within your browser. We never store raw audio recordings of your voice on our servers. Only the text transcripts you review and confirm are saved.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141414]">3. How AI Uses Your Answers</h2>
            <p className="text-[15px] text-[#3A3733] leading-relaxed">
              When you submit an answer, it is compared against verified expert answers and key point checklists to generate specific, qualitative coaching. Your answers are never sold to third parties or used to train public foundational models.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#141414]">4. Your Control and Rights</h2>
            <p className="text-[15px] text-[#3A3733] leading-relaxed">
              You maintain complete control over your data. You can delete individual interview sessions directly from your History screen, or permanently delete your account and all associated practice data at any time from your Account screen.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
