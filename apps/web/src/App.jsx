import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/AppShell';
import Home from './pages/Home';

function PlaceholderScreen({ title, description }) {
  return (
    <div className="bg-white border border-[#E7E4DE] rounded-2xl p-8 max-w-2xl">
      <h1 className="text-2xl font-extrabold text-[#141414]">{title}</h1>
      <p className="text-sm text-[#5C5852] mt-2">{description}</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route
            path="/interview"
            element={
              <PlaceholderScreen
                title="Interview Practice"
                description="Topic picker and voice check screen will be built in the next step."
              />
            }
          />
          <Route
            path="/interview/session"
            element={
              <PlaceholderScreen
                title="Interview Session"
                description="Live mock interview with Riya and voice recording will be built in Step 5c."
              />
            }
          />
          <Route
            path="/history"
            element={
              <PlaceholderScreen
                title="Interview History"
                description="90-day retention and attempt comparison history will be built in Step 5d."
              />
            }
          />
          <Route
            path="/account"
            element={
              <PlaceholderScreen
                title="Account Settings"
                description="User profile and privacy controls will be built in Step 5e."
              />
            }
          />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
