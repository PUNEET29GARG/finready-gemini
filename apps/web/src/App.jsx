import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/AppShell';

function PlaceholderScreen({ title, subtitle }) {
  return (
    <AppShell>
      <header>
        <h1 style={{ margin: 0, fontSize: '30px', fontWeight: 800, letterSpacing: '-0.02em' }}>
          {title}
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: '15px', color: '#5C5852' }}>{subtitle}</p>
      </header>
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #E7E4DE',
          borderRadius: '20px',
          padding: '24px',
          fontSize: '15px',
          color: '#5C5852',
        }}
      >
        App shell and mock data layer are connected. We will plug in the full {title} screen next.
      </div>
    </AppShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route
          path="/home"
          element={<PlaceholderScreen title="Good evening, Aarav" subtitle="Ready for today's practice?" />}
        />
        <Route
          path="/interview"
          element={
            <PlaceholderScreen
              title="Interview practice"
              subtitle="Pick a topic. Riya asks the questions and gives you feedback after every answer."
            />
          }
        />
        <Route
          path="/interview/session"
          element={
            <PlaceholderScreen
              title="Mutual funds mock interview"
              subtitle="Question 3 of 5 · you can leave any time, progress is saved"
            />
          }
        />
        <Route
          path="/history"
          element={
            <PlaceholderScreen
              title="Interview history"
              subtitle="Full interview details are kept for 90 days, and your last 2 tries of each topic stay for comparison. Your progress summary is kept for 1 year."
            />
          }
        />
        <Route
          path="/account"
          element={<PlaceholderScreen title="Account" subtitle="Your profile, preferences and data." />}
        />
      </Routes>
    </BrowserRouter>
  );
}
