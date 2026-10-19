import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/AppShell';
import Home from './pages/Home';
import InterviewSetup from './pages/InterviewSetup';
import InterviewSession from './pages/InterviewSession';
import History from './pages/History';
import Account from './pages/Account';
import SignIn from './pages/SignIn';
import Landing from './pages/Landing';
import PrivacyNotice from './pages/PrivacyNotice';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/privacy" element={<PrivacyNotice />} />

        <Route element={<AppShell />}>
          <Route path="/home" element={<Home />} />
          <Route path="/interview-setup" element={<InterviewSetup />} />
          <Route path="/interview" element={<InterviewSession />} />
          <Route path="/history" element={<History />} />
          <Route path="/account" element={<Account />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
