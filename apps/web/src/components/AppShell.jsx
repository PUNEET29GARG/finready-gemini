import React from 'react';
import { NavLink } from 'react-router-dom';
import { getFeatureFlags } from '../data/api';

function FindMyCollegeLogo() {
  return (
    <svg
      viewBox="0 0 180 128"
      style={{ width: '92px', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Find My College"
    >
      {/* Geometric emblem matching Find My College reversed brand mark */}
      <polygon points="48,2 118,2 146,50 76,50" fill="#FF6A00" />
      <polygon points="60,20 45,46 66,82 108,82 120,62 96,20" fill="#2952CC" />
      <polygon points="60,20 100,20 120,50 76,50" fill="#C80000" />
      {/* find my */}
      <text
        x="14"
        y="105"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="-0.5"
      >
        find
      </text>
      <text
        x="96"
        y="105"
        fill="#FF6A00"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="800"
        fontSize="30"
        letterSpacing="-0.5"
      >
        my
      </text>
      {/* COLLEGE */}
      <text
        x="90"
        y="124"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="15"
        letterSpacing="4.5"
      >
        COLLEGE
      </text>
    </svg>
  );
}

export default function AppShell({ children, compactTop = false }) {
  const flags = getFeatureFlags();

  const navItems = [
    {
      to: '/home',
      label: 'Home',
      show: true,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
          <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
          <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
        </svg>
      ),
    },
    {
      to: '/interview',
      label: 'Interview practice',
      show: true,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1 -6 0z" />
          <path d="M5 10a7 7 0 0 0 14 0" />
          <path d="M8 21l8 0" />
          <path d="M12 17l0 4" />
        </svg>
      ),
    },
    {
      to: '/doubt',
      label: 'Clear My Doubt',
      show: flags.feature_doubt,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 9h8" />
          <path d="M8 13h6" />
          <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z" />
        </svg>
      ),
    },
    {
      to: '/history',
      label: 'History',
      show: true,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 8l0 4l2 2" />
          <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
        </svg>
      ),
    },
    {
      to: '/performance',
      label: 'Performance',
      show: flags.feature_performance && flags.scoring_enabled,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19l16 0" />
          <path d="M4 15l4 -6l4 2l4 -5l4 4" />
        </svg>
      ),
    },
    {
      to: '/question-bank',
      label: 'Question bank',
      show: flags.feature_question_bank,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3v4a1 1 0 0 0 1 1h4" />
          <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
          <path d="M9 13l6 0" />
          <path d="M9 17l6 0" />
        </svg>
      ),
    },
    {
      to: '/book',
      label: 'My Prep Book',
      show: flags.feature_prep_book,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0" />
          <path d="M3 6l0 13" />
          <path d="M12 6l0 13" />
          <path d="M21 6l0 13" />
        </svg>
      ),
    },
    {
      to: '/account',
      label: 'Account',
      show: true,
      icon: (
        <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
          <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
        </svg>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexWrap: 'wrap',
        background: '#F6F5F2',
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        color: '#141414',
      }}
    >
      <nav
        aria-label="Main"
        style={{
          flex: '1 1 248px',
          maxWidth: '248px',
          minWidth: '248px',
          background: '#141414',
          color: '#D9D5CE',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
          padding: '28px 20px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
            paddingBottom: '20px',
            borderBottom: '1px solid #2B2B2B',
          }}
        >
          <FindMyCollegeLogo />
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '22px',
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              FinReady
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#A8A39B',
                marginTop: '2px',
              }}
            >
              Finance interview practice
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems
            .filter((item) => item.show)
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: isActive ? '#FF6A00' : 'transparent',
                  color: isActive ? '#141414' : '#D9D5CE',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '15px',
                  textDecoration: 'none',
                })}
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <button
            type="button"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid #2E2E2E',
              background: '#1E1E1E',
              color: '#D9D5CE',
              font: 'inherit',
              fontSize: '15px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
              <path d="M9 12h12l-3 -3" />
              <path d="M18 15l3 -3" />
            </svg>
            Sign out
          </button>
        </div>
      </nav>

      <main
        style={{
          flex: '999 1 560px',
          minWidth: 0,
          padding: compactTop ? '28px 40px 48px' : '32px 40px 48px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '22px',
        }}
      >
        {children}
      </main>
    </div>
  );
}
