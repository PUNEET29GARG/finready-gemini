// Single data layer for FinReady (DEC-037).
// All screens read and write through these functions instead of hard-coding data.

const initialState = {
  featureFlags: {
    feature_doubt: false,
    feature_study_notes: false,
    feature_question_bank: false,
    feature_performance: false,
    feature_prep_book: false,
    feature_motivation: false,
    scoring_enabled: false,
  },
  user: {
    id: 'usr_aarav_01',
    name: 'Aarav Kapoor',
    initials: 'AK',
    email: 'aarav.kapoor@example.com',
    role: 'learner',
    streakDays: 6,
    weeklyGoal: 5,
    weeklyDone: 3,
    interviewsLeftToday: 2,
    dailyInterviewLimit: 3,
    preferences: {
      defaultAnswerMode: 'Speak',
      weeklyGoal: 5,
      readAloudAutomatically: true,
    },
    signInMethods: [
      { name: 'Email one-time code', status: 'Active' },
      { name: 'Google', status: 'Connected' },
    ],
    retention: {
      interviewDetailDays: 90,
      lastTriesKeptPerTopic: 2,
      progressSummaryLabel: '1 year',
      voiceRecordingsLabel: 'Never saved',
    },
  },
  unfinishedInterview: {
    id: 'int_mf_current',
    topicId: 'mf',
    title: 'Mutual funds mock interview',
    shortTopic: 'Mutual funds',
    savedAgo: 'Riya saved your place 2 hours ago',
    subtitle: 'Question 3 of 5 · started on your phone',
    bannerText: 'Mutual funds · question 3 of 5',
    currentQuestionNumber: 3,
    totalQuestions: 5,
  },
  topics: [
    {
      id: 'fs',
      name: 'Financial statements',
      initials: 'FS',
      desc: 'P&L, balance sheet, cash flow and how they connect.',
      meta: 'Practised 1 time',
      bg: '#FFF1E6',
      fg: '#8A3600',
      questionMode: '5 main questions',
    },
    {
      id: 'eq',
      name: 'Equities and capital markets',
      initials: 'EQ',
      desc: 'Stocks, IPOs, indices and how markets work.',
      meta: 'Practised 1 time',
      bg: '#EAF0FF',
      fg: '#2440A8',
      questionMode: '5 main questions',
    },
    {
      id: 'mf',
      name: 'Mutual funds · 1.1 Part 1',
      shortName: 'Mutual funds',
      initials: 'MF',
      desc: 'Fund types, NAV, expense ratio, SIPs.',
      meta: 'In progress',
      bg: '#FFF1E6',
      fg: '#8A3600',
      questionMode: 'All questions in part (up to 10)',
    },
    {
      id: 'mf_p2',
      name: 'Mutual funds · 1.2 Part 2',
      shortName: 'Mutual funds (Part 2)',
      initials: 'MF',
      desc: 'Direct vs regular plans, taxation, exit load and risk-o-meter.',
      meta: 'New for you',
      bg: '#FFF1E6',
      fg: '#8A3600',
      questionMode: 'All questions in part (up to 10)',
    },
    {
      id: 'aif',
      name: 'AIF and PMS',
      initials: 'AP',
      desc: 'Alternative investment funds and portfolio management services.',
      meta: 'New for you',
      bg: '#FDECEC',
      fg: '#A61B1B',
      questionMode: '5 main questions',
    },
    {
      id: 'val',
      name: 'Company valuation',
      initials: 'CV',
      desc: 'DCF, multiples and what drives value.',
      meta: 'Practised 1 time',
      bg: '#EAF0FF',
      fg: '#2440A8',
      questionMode: '5 main questions',
    },
    {
      id: 'tax',
      name: 'Taxation',
      initials: 'TX',
      desc: 'Direct and indirect tax basics for finance roles.',
      meta: 'Practised 1 time',
      bg: '#F0EDE8',
      fg: '#3A3733',
      questionMode: '5 main questions',
    },
    {
      id: 'mix',
      name: 'Mixed topics',
      initials: 'MX',
      desc: 'A bit of everything, like a real interview.',
      meta: 'New for you',
      bg: '#141414',
      fg: '#FF6A00',
      questionMode: '5 main questions',
    },
  ],
  recentInterviews: [
    { id: 'hist_fs_1', topic: 'Financial statements', date: '12 Oct 2026', status: 'Completed' },
    { id: 'hist_eq_1', topic: 'Equities and capital markets', date: '10 Oct 2026', status: 'Completed' },
    { id: 'hist_val_1', topic: 'Company valuation', date: '8 Oct 2026', status: 'Completed' },
  ],
  historyRows: [
    {
      id: 'int_mf_current',
      topic: 'Mutual funds',
      answered: '2 of 5 answered',
      date: '15 Oct 2026',
      status: 'In progress',
      until: '13 Jan 2027 (90 days)',
      action: 'Resume',
      key: 'progress',
    },
    {
      id: 'hist_fs_1',
      topic: 'Financial statements',
      answered: '5 of 5 answered',
      date: '12 Oct 2026',
      status: 'Completed',
      until: '10 Jan 2027 (90 days)',
      action: 'Open',
      key: 'done',
      completedDate: 'Completed · 12 Oct 2026',
      questions: [
        {
          q: '1. How do the three financial statements connect?',
          note: 'Clear structure. Next time, link net profit to retained earnings explicitly.',
          followUp: null,
        },
        {
          q: '2. Why can a profitable company run out of cash?',
          note: 'Good receivables example. Also mention inventory build-up.',
          followUp: '+ 1 follow-up',
        },
        {
          q: '3. What does negative working capital tell you?',
          note: 'Correct. Add that it can be normal for businesses like large retailers.',
          followUp: null,
        },
        {
          q: '4. How does depreciation affect each statement?',
          note: 'P&L and balance sheet covered. Add the add-back in the cash-flow statement.',
          followUp: null,
        },
        {
          q: '5. Revenue vs cash from operations?',
          note: 'Strong, well-structured answer.',
          followUp: null,
        },
      ],
    },
    {
      id: 'hist_val_1',
      topic: 'Company valuation',
      answered: '5 of 5 answered',
      date: '8 Oct 2026',
      status: 'Completed',
      until: '6 Jan 2027 (90 days)',
      action: 'Open',
      key: 'done',
      completedDate: 'Completed · 8 Oct 2026',
      questions: [
        {
          q: '1. Walk me through a Discounted Cash Flow (DCF) valuation.',
          note: 'Good overview of free cash flows and terminal value.',
          followUp: '+ 1 follow-up',
        },
        {
          q: '2. When would you use EV/EBITDA instead of P/E?',
          note: 'Well explained on capital structure differences.',
          followUp: null,
        },
      ],
    },
    {
      id: 'hist_eq_1',
      topic: 'Equities and capital markets',
      answered: '5 of 5 answered',
      date: '30 Sep 2026',
      status: 'Completed',
      until: '29 Dec 2026 (90 days)',
      action: 'Open',
      key: 'done',
      completedDate: 'Completed · 30 Sep 2026',
      questions: [
        {
          q: '1. What is the difference between primary and secondary markets?',
          note: 'Clear distinction between IPO issuance and exchange trading.',
          followUp: null,
        },
      ],
    },
    {
      id: 'hist_tax_1',
      topic: 'Taxation',
      answered: '5 of 5 answered',
      date: '21 Sep 2026',
      status: 'Completed',
      until: '20 Dec 2026 (90 days)',
      action: 'Open',
      key: 'done',
      completedDate: 'Completed · 21 Sep 2026',
      questions: [
        {
          q: '1. How do short-term and long-term capital gains differ for equity funds?',
          note: 'Accurate holding period explanation.',
          followUp: null,
        },
      ],
    },
  ],
  activeSession: {
    id: 'int_mf_current',
    title: 'Mutual funds mock interview',
    subtitle: 'Question 3 of 5 · you can leave any time, progress is saved',
    saveStatus: 'saved',
    steps: [
      { id: 1, label: 'Q1 · done', state: 'done' },
      { id: 2, label: 'Q2 · done + follow-up', state: 'done' },
      { id: 3, label: 'Q3 · now', state: 'current' },
      { id: 4, label: 'Q4', state: 'upcoming' },
      { id: 5, label: 'Q5', state: 'upcoming' },
    ],
    currentQuestion: {
      number: 3,
      label: 'Question 3',
      text: "What is an expense ratio, and how does it affect a mutual fund investor's returns?",
      defaultDraft:
        "An expense ratio is the yearly fee a fund charges, shown as a percentage of the money it manages. It covers fund management and running costs. It is taken out of the fund's assets, so the NAV already reflects it, and over many years a higher expense ratio means noticeably lower returns for the investor.",
    },
    previousFeedback: {
      questionLabel: 'Feedback · question 2',
      topicTitle: 'Open-ended vs close-ended mutual funds',
      wentWell: [
        'You explained that open-ended funds let investors buy and redeem units at any time at NAV.',
        'You mentioned that close-ended funds have a fixed maturity date.',
      ],
      makeStronger: [
        'Add that close-ended units are listed on a stock exchange after the NFO, so you usually exit by selling to another investor.',
        'Name liquidity as the practical trade-off an interviewer is looking for.',
      ],
      followUpAnswered: 'Why might a close-ended fund trade at a discount to its NAV?',
      flaggedForReview: false,
    },
  },
};

export function getFeatureFlags() {
  return { ...initialState.featureFlags };
}

export function getHomeData() {
  return {
    user: { ...initialState.user },
    unfinishedInterview: initialState.unfinishedInterview
      ? { ...initialState.unfinishedInterview }
      : null,
    quickTopics: [
      { id: 'fs', name: 'Financial statements', highlight: false },
      { id: 'val', name: 'Company valuation', highlight: false },
      { id: 'mix', name: 'Mixed topics', highlight: true },
    ],
    recentInterviews: [...initialState.recentInterviews],
    featureFlags: getFeatureFlags(),
  };
}

export function listTopics() {
  return {
    unfinishedInterview: initialState.unfinishedInterview
      ? { ...initialState.unfinishedInterview }
      : null,
    topics: [...initialState.topics],
    interviewsLeftToday: initialState.user.interviewsLeftToday,
    dailyInterviewLimit: initialState.user.dailyInterviewLimit,
  };
}

export function getInterviewSession() {
  return JSON.parse(JSON.stringify(initialState.activeSession));
}

export function listHistory(filter = 'all') {
  const rows = initialState.historyRows.filter(
    (r) => filter === 'all' || r.key === filter
  );
  return {
    rows,
    retentionNotice:
      'Full interview details are kept for 90 days, and your last 2 tries of each topic stay for comparison. Your progress summary is kept for 1 year.',
  };
}

export function deleteInterview(id) {
  initialState.historyRows = initialState.historyRows.filter((r) => r.id !== id);
  initialState.recentInterviews = initialState.recentInterviews.filter(
    (r) => r.id !== id
  );
  if (
    initialState.unfinishedInterview &&
    initialState.unfinishedInterview.id === id
  ) {
    initialState.unfinishedInterview = null;
  }
  return true;
}

export function getAccountData() {
  return {
    user: JSON.parse(JSON.stringify(initialState.user)),
    featureFlags: getFeatureFlags(),
  };
}

export function updateAccountPreferences(updates) {
  if (updates.displayName !== undefined) {
    initialState.user.name = updates.displayName;
  }
  if (updates.defaultAnswerMode !== undefined) {
    initialState.user.preferences.defaultAnswerMode = updates.defaultAnswerMode;
  }
  if (updates.weeklyGoal !== undefined) {
    initialState.user.preferences.weeklyGoal = Number(updates.weeklyGoal);
    initialState.user.weeklyGoal = Number(updates.weeklyGoal);
  }
  if (updates.readAloudAutomatically !== undefined) {
    initialState.user.preferences.readAloudAutomatically =
      updates.readAloudAutomatically;
  }
  return getAccountData();
}
