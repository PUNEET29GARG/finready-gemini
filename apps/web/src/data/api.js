// FinReady Central Mock Data Layer

const defaultUser = {
  name: 'Aarav Kapoor',
  initials: 'AK',
  email: 'aarav.kapoor@example.com',
  interviewsLeftToday: 2,
  dailyInterviewLimit: 3,
};

function getStoredUser() {
  try {
    const raw = localStorage.getItem('finready_user');
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return defaultUser;
}

export function getFeatureFlags() {
  return {
    clearMyDoubt: false,
    scoring: false,
    motivation: false,
    prepBook: false,
    studyNotes: false,
  };
}

export function getHomeData() {
  const user = getStoredUser();
  return {
    user: { ...user },
    unfinishedInterview: {
      id: 'mf-q3',
      topic: 'Mutual funds mock interview',
      currentQuestion: 3,
      totalQuestions: 5,
      startedOn: 'your phone',
      savedAgo: '2 hours ago',
    },
    quickTopics: [
      { id: 'fs', name: 'Financial statements', highlight: false },
      { id: 'val', name: 'Company valuation', highlight: false },
      { id: 'mix', name: 'Mixed topics', highlight: true },
    ],
    recentInterviews: [
      { id: '1', topic: 'Financial statements', date: '12 Oct 2026', status: 'Completed' },
      { id: '2', topic: 'Equities and capital markets', date: '10 Oct 2026', status: 'Completed' },
      { id: '3', topic: 'Company valuation', date: '8 Oct 2026', status: 'Completed' },
    ],
    featureFlags: getFeatureFlags(),
  };
}

export function listTopics() {
  const user = getStoredUser();
  return {
    unfinishedInterview: {
      topic: 'Mutual funds',
      currentQuestion: 3,
      totalQuestions: 5,
    },
    topics: [
      { id: 'fs', name: 'Financial statements', initials: 'FS', desc: 'P&L, balance sheet, cash flow and how they connect.', meta: 'Practised 1 time', bg: '#FFF1E6', fg: '#8A3600' },
      { id: 'eq', name: 'Equities and capital markets', initials: 'EQ', desc: 'Stocks, IPOs, indices and how markets work.', meta: 'Practised 1 time', bg: '#EAF0FF', fg: '#2440A8' },
      { id: 'mf', name: 'Mutual funds', initials: 'MF', desc: 'Fund types, NAV, expense ratio, SIPs.', meta: 'In progress', bg: '#FFF1E6', fg: '#8A3600' },
      { id: 'aif', name: 'AIF and PMS', initials: 'AP', desc: 'Alternative investment funds and portfolio management services.', meta: 'New for you', bg: '#FDECEC', fg: '#A61B1B' },
      { id: 'val', name: 'Company valuation', initials: 'CV', desc: 'DCF, multiples and what drives value.', meta: 'Practised 1 time', bg: '#EAF0FF', fg: '#2440A8' },
      { id: 'tax', name: 'Taxation', initials: 'TX', desc: 'Direct and indirect tax basics for finance roles.', meta: 'Practised 1 time', bg: '#F0EDE8', fg: '#3A3733' },
      { id: 'mix', name: 'Mixed topics', initials: 'MX', desc: 'A bit of everything, like a real interview.', meta: 'New for you', bg: '#141414', fg: '#FF6A00' },
    ],
    interviewsLeftToday: user.interviewsLeftToday,
    dailyInterviewLimit: user.dailyInterviewLimit,
  };
}

export function getAccountData() {
  return getStoredUser();
}

export function updateAccountPreferences(updates) {
  const current = getStoredUser();
  const next = { ...current, ...updates };
  if (updates.name) {
    const parts = updates.name.trim().split(' ');
    next.initials = parts.map(p => p[0]).join('').toUpperCase().slice(0, 2);
  }
  localStorage.setItem('finready_user', JSON.stringify(next));
  return next;
}

export function listHistory(filter = 'all') {
  const rows = [
    { id: '1', topic: 'Mutual funds', answered: '3 of 5 questions answered', date: 'Today, 2:30 PM', status: 'In progress', expiry: 'In 90 days' },
    { id: '2', topic: 'Financial statements', answered: '5 of 5 questions answered', date: '12 Oct 2026', status: 'Completed', expiry: '10 Jan 2027' },
    { id: '3', topic: 'Equities and capital markets', answered: '5 of 5 questions answered', date: '10 Oct 2026', status: 'Completed', expiry: '8 Jan 2027' },
    { id: '4', topic: 'Company valuation', answered: '5 of 5 questions answered', date: '8 Oct 2026', status: 'Completed', expiry: '6 Jan 2027' },
  ];
  if (filter === 'completed') return rows.filter(r => r.status === 'Completed');
  if (filter === 'in_progress') return rows.filter(r => r.status === 'In progress');
  return rows;
}
