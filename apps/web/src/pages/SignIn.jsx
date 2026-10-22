import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

export default function SignIn() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  useEffect(() => {
    if (searchParams.get('mode') === 'signup') {
      setMode('signup');
    }
  }, [searchParams]);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) {
      alert('Please enter your email address');
      return;
    }
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const displayName = mode === 'signup' && name ? name : (email.split('@')[0] || 'Aarav Kapoor');
    localStorage.setItem(
      'finready_user',
      JSON.stringify({
        email,
        displayName,
        signedIn: true
      })
    );
    navigate('/home');
  };

  const handleGoogleSignIn = () => {
    localStorage.setItem(
      'finready_user',
      JSON.stringify({
        email: 'learner@example.com',
        displayName: 'Aarav Kapoor',
        signedIn: true
      })
    );
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#F6F5F2] font-['Plus_Jakarta_Sans',sans-serif] text-[#141414] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#E7E4DE] rounded-[24px] p-8 shadow-sm flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-2 text-center pb-2 border-b border-[#F0EDE8]">
          <img src="/logo.png" alt="Find My College" className="w-10 h-auto" />
          <h1 className="text-2xl font-extrabold text-[#141414]">FinReady</h1>
          <p className="text-xs text-[#5C5852]">AI Banking & Finance Interview Practice</p>
        </div>

        {/* Tab Toggle: Sign in vs Create account (Sign up) */}
        <div className="flex p-1 rounded-xl bg-[#ECE9E3]">
          <button
            type="button"
            onClick={() => { setMode('signin'); setOtpSent(false); }}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
              mode === 'signin' ? 'bg-white text-[#141414] shadow-sm' : 'text-[#5C5852]'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setOtpSent(false); }}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
              mode === 'signup' ? 'bg-white text-[#141414] shadow-sm' : 'text-[#5C5852]'
            }`}
          >
            Create account
          </button>
        </div>

        {/* Google One-Click Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-[#E4E0D9] bg-white text-sm font-bold text-[#141414] hover:bg-[#FBFAF8] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          {mode === 'signup' ? 'Sign up with Google' : 'Sign in with Google'}
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-[#E7E4DE]" />
          <span className="text-xs text-[#5C5852] font-semibold">or with email one-time code (OTP)</span>
          <div className="flex-1 h-px bg-[#E7E4DE]" />
        </div>

        {/* Email OTP Form */}
        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="user-name" className="text-xs font-semibold text-[#5C5852]">Your full name</label>
                <input
                  id="user-name"
                  type="text"
                  placeholder="e.g. Aarav Kapoor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={mode === 'signup'}
                  className="p-3 rounded-xl border border-[#E4E0D9] text-sm text-[#141414] focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-email" className="text-xs font-semibold text-[#5C5852]">Email address</label>
              <input
                id="user-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-3 rounded-xl border border-[#E4E0D9] text-sm text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <button
              type="submit"
              className="mt-1 py-3 px-4 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-sm hover:bg-[#E55F00] transition-colors shadow-sm"
            >
              Send verification code
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
            <div className="p-3 rounded-xl bg-[#FFF1E6] text-xs text-[#8A3600]">
              Verification code sent to <span className="font-bold">{email}</span>. Check your inbox.
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="otp-input" className="text-xs font-semibold text-[#5C5852]">Enter 6-digit verification code</label>
              <input
                id="otp-input"
                type="text"
                maxLength={6}
                placeholder="123456"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                required
                className="p-3 rounded-xl border border-[#E4E0D9] text-center text-lg tracking-widest font-bold text-[#141414] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <button
              type="submit"
              className="py-3 px-4 rounded-xl bg-[#FF6A00] text-[#141414] font-extrabold text-sm hover:bg-[#E55F00] transition-colors shadow-sm"
            >
              Verify code & proceed
            </button>

            <button
              type="button"
              onClick={() => setOtpSent(false)}
              className="text-xs text-[#5C5852] hover:text-[#141414] underline text-center"
            >
              Change email address
            </button>
          </form>
        )}

        {/* Footer links */}
        <div className="text-center text-xs text-[#5C5852] pt-2 border-t border-[#F0EDE8]">
          By continuing, you agree to the{' '}
          <Link to="/privacy" className="text-[#2440A8] font-semibold hover:underline">
            FinReady Privacy Notice
          </Link>
          .
        </div>
      </div>
    </div>
  );
}
