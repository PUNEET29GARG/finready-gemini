-- ============================================================================
-- Migration 002: Seed Initial Content (Settings, Prompt, Topics, Questions)
-- Project: FinReady (AI Banking & Finance Interview Platform)
-- ============================================================================

-- 1. APP SETTINGS (Default Configuration and Bounds)
insert into public.app_settings (key, value, value_type, min_value, max_value, description)
values
  ('questions_per_interview', '5'::jsonb, 'integer', 1, 20, 'Default number of questions per interview'),
  ('followups_enabled', 'true'::jsonb, 'boolean', null, null, 'Enable follow-up questions from interviewer'),
  ('max_followups_per_question', '1'::jsonb, 'integer', 0, 3, 'Maximum number of follow-ups per question'),
  ('max_ai_responses_per_interview', '12'::jsonb, 'integer', 2, 40, 'Cap on total AI feedback responses per interview'),
  ('scoring_enabled', 'false'::jsonb, 'boolean', null, null, 'Numerical scoring toggle (default OFF per DEC-005)'),
  ('interviews_per_learner_per_day', '3'::jsonb, 'integer', 1, 20, 'Daily practice quota per learner'),
  ('interview_detail_retention_days', '90'::jsonb, 'integer', 30, 365, 'Retention period for full transcripts and feedback'),
  ('performance_retention_days', '365'::jsonb, 'integer', 90, 730, 'Retention period for lightweight performance records'),
  ('doubt_retention_days', '30'::jsonb, 'integer', 7, 365, 'Retention period for Clear My Doubt chats'),
  ('max_questions_all_part', '10'::jsonb, 'integer', 3, 20, 'Maximum questions when a topic part is in all mode'),
  ('topics_see_all_threshold', '9'::jsonb, 'integer', 4, 30, 'Topic card threshold before showing See all topics toggle'),
  ('key_points_ai_drafting', 'true'::jsonb, 'boolean', null, null, 'Allow AI to auto-draft key points when blank in imports'),
  ('max_answer_chars', '3000'::jsonb, 'integer', 500, 6000, 'Character ceiling for learner answers to protect free token quota'),
  ('misuse_strikes_before_block', '3'::jsonb, 'integer', 1, 10, 'Number of guardrail strikes before temporary 24-hour block'),
  ('misuse_block_hours', '24'::jsonb, 'integer', 1, 168, 'Duration of temporary block in hours'),
  ('ai_kill_switch', 'false'::jsonb, 'boolean', null, null, 'Emergency master switch to disable live AI calls'),
  ('reference_strictness_mode', '"expert_and_keypoints"'::jsonb, 'text', null, null, 'Grounding strictness mode: expert_and_keypoints vs keypoints_strict'),
  ('ai_temperature', '"0.2"'::jsonb, 'text', 0.0, 1.0, 'AI model temperature (0.0 to 1.0)'),
  ('ai_max_output_tokens', '500'::jsonb, 'integer', 100, 2000, 'Maximum token output per AI feedback request'),
  ('feature_doubt', 'false'::jsonb, 'boolean', null, null, 'Clear My Doubt chat mode (V2 feature flag)'),
  ('feature_study_notes', 'false'::jsonb, 'boolean', null, null, 'Study Notes generation and PDF download (V2 feature flag)'),
  ('feature_question_bank_page', 'false'::jsonb, 'boolean', null, null, 'Curated 50-question bank page (V2 feature flag)'),
  ('feature_performance', 'false'::jsonb, 'boolean', null, null, 'Performance analytics page (V2 feature flag)'),
  ('feature_prep_book', 'false'::jsonb, 'boolean', null, null, 'My Prep Book notebook builder (V2 feature flag)'),
  ('feature_motivation', 'false'::jsonb, 'boolean', null, null, 'Gamification, streaks, and badges on home (V2 feature flag)')
on conflict (key) do update set
  value = excluded.value,
  description = excluded.description,
  updated_at = now();

-- 2. PROMPT VERSIONS (Active System Prompt for Riya)
insert into public.prompt_versions (version, prompt_text, reference_strictness_mode, is_active, activated_at)
values (
  'v1.0',
  'You are Riya, an experienced, warm, and professional banking and finance interview coach on FinReady (by Find My College). Your goal is to help learners build practical confidence for real finance job interviews. Evaluate the learner answer strictly against the provided Expert Answer and Key Points. Acknowledge finance facts explained in Hindi or Hinglish fairly and coach them on phrasing in professional interview English. Point out what went well, what points they missed, and give constructive communication advice if they rambled. If follow-ups are enabled, provide one relevant follow-up question probing a trade-off or gap. Return your feedback strictly in valid JSON format.',
  'expert_and_keypoints',
  true,
  now()
)
on conflict (version) do update set
  prompt_text = excluded.prompt_text,
  is_active = excluded.is_active,
  activated_at = now();

-- 3. TOPICS (Core Finance Topics & Neutral Parts per DEC-063)
insert into public.topics (slug, name, description, group_name, part_label, part_title, tile_initials, tile_colour, status, display_order, question_mode, questions_per_interview)
values
  ('mutual-funds-part-1', 'Mutual funds · Part 1', 'Fund types, open vs close-ended, NAV, and expense ratios.', 'Mutual funds', '1.1', 'Part 1', 'MF', 'orange', 'live', 1, 'all', 5),
  ('mutual-funds-part-2', 'Mutual funds · Part 2', 'SIP, STP, SWP, direct vs regular plans, and taxation.', 'Mutual funds', '1.2', 'Part 2', 'MF', 'orange', 'live', 2, 'all', 5),
  ('financial-statements', 'Financial statements', 'P&L, balance sheet, cash flow and how they connect.', null, null, null, 'FS', 'orange', 'live', 3, 'count', 5),
  ('equities-capital-markets', 'Equities and capital markets', 'Stocks, IPOs, indices, and how secondary markets work.', null, null, null, 'EQ', 'blue', 'live', 4, 'count', 5),
  ('company-valuation', 'Company valuation', 'DCF, trading multiples, and what drives company valuation.', null, null, null, 'CV', 'blue', 'live', 5, 'count', 5),
  ('aif-and-pms', 'AIF and PMS', 'Alternative investment funds and portfolio management services.', null, null, null, 'AP', 'red', 'live', 6, 'count', 5),
  ('taxation', 'Taxation', 'Direct and indirect tax basics for finance roles.', null, null, null, 'TX', 'neutral', 'live', 7, 'count', 5)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  group_name = excluded.group_name,
  part_label = excluded.part_label,
  part_title = excluded.part_title,
  tile_initials = excluded.tile_initials,
  tile_colour = excluded.tile_colour,
  status = excluded.status,
  display_order = excluded.display_order,
  question_mode = excluded.question_mode,
  questions_per_interview = excluded.questions_per_interview,
  updated_at = now();

-- 4. QUESTIONS (Approved Questions for Mutual Funds Part 1)
insert into public.questions (external_id, topic_id, question_text, expert_answer, key_points, key_points_source, difficulty, followup_hints, status, include_in_pdf, display_order)
select
  'MF-001',
  id,
  'What is an expense ratio in a mutual fund, and why does it matter to an investor?',
  'The expense ratio is the annual percentage fee charged by an Asset Management Company (AMC) to manage a mutual fund scheme. It covers fund management costs, administrative expenses, marketing and distribution fees. It matters directly because it is deducted from the fund''s gross returns daily before arriving at the Net Asset Value (NAV). A higher expense ratio compounds over time and reduces the investor''s overall long-term wealth.',
  '["Annual percentage fee charged by the AMC", "Covers fund management, operations, and administration", "Deducted daily from fund assets / NAV", "Lower expense ratio leads to higher compound returns for investors"]'::jsonb,
  'sheet',
  'basic',
  'How do expense ratios differ between Direct and Regular plans?',
  'approved',
  true,
  1
from public.topics where slug = 'mutual-funds-part-1'
on conflict (external_id) do update set
  question_text = excluded.question_text,
  expert_answer = excluded.expert_answer,
  key_points = excluded.key_points,
  followup_hints = excluded.followup_hints,
  status = excluded.status,
  include_in_pdf = excluded.include_in_pdf,
  display_order = excluded.display_order,
  updated_at = now();

insert into public.questions (external_id, topic_id, question_text, expert_answer, key_points, key_points_source, difficulty, followup_hints, status, include_in_pdf, display_order)
select
  'MF-002',
  id,
  'Explain the difference between open-ended and close-ended mutual funds.',
  'Open-ended funds allow investors to purchase or redeem units on any business day directly from the mutual fund house at the prevailing Net Asset Value (NAV). There is no fixed maturity date, and the fund''s unit capital expands or contracts with demand. In contrast, close-ended funds issue units only during the initial New Fund Offer (NFO) and have a fixed maturity period. Post-NFO, investors cannot redeem directly from the AMC until maturity, but the units are listed and traded on a stock exchange.',
  '["Open-ended allows buying and redeeming at any time at NAV", "Close-ended has a fixed maturity period", "Open-ended unit capital fluctuates; close-ended unit capital stays constant", "Close-ended units trade on stock exchanges post-NFO"]'::jsonb,
  'sheet',
  'basic',
  'Why might a close-ended fund trade at a discount to its Net Asset Value on the stock exchange?',
  'approved',
  true,
  2
from public.topics where slug = 'mutual-funds-part-1'
on conflict (external_id) do update set
  question_text = excluded.question_text,
  expert_answer = excluded.expert_answer,
  key_points = excluded.key_points,
  followup_hints = excluded.followup_hints,
  status = excluded.status,
  include_in_pdf = excluded.include_in_pdf,
  display_order = excluded.display_order,
  updated_at = now();

insert into public.questions (external_id, topic_id, question_text, expert_answer, key_points, key_points_source, difficulty, followup_hints, status, include_in_pdf, display_order)
select
  'MF-003',
  id,
  'What is Net Asset Value (NAV) and how is it calculated?',
  'Net Asset Value (NAV) represents the per-unit market value of a mutual fund scheme. It is calculated by taking the total market value of all securities held in the portfolio, adding accrued income and other assets, subtracting all liabilities and accrued expenses, and dividing the resulting net assets by the total number of outstanding units. It is computed and published at the close of every business day.',
  '["Per-unit price or book value of the mutual fund scheme", "Calculated as (Total Assets - Liabilities and Expenses) / Total Units Outstanding", "Computed and updated at the end of each business day"]'::jsonb,
  'sheet',
  'basic',
  'Does a higher NAV mean a fund is more expensive or worse than a lower NAV fund?',
  'approved',
  true,
  3
from public.topics where slug = 'mutual-funds-part-1'
on conflict (external_id) do update set
  question_text = excluded.question_text,
  expert_answer = excluded.expert_answer,
  key_points = excluded.key_points,
  followup_hints = excluded.followup_hints,
  status = excluded.status,
  include_in_pdf = excluded.include_in_pdf,
  display_order = excluded.display_order,
  updated_at = now();

insert into public.questions (external_id, topic_id, question_text, expert_answer, key_points, key_points_source, difficulty, followup_hints, status, include_in_pdf, display_order)
select
  'MF-004',
  id,
  'What is the difference between an equity fund and a debt fund in terms of risk and investment objective?',
  'Equity funds invest predominantly in equities (shares) of publicly listed companies. Their primary objective is long-term capital appreciation, but they carry higher market risk and volatility. Debt funds invest in fixed-income securities such as government bonds, treasury bills, corporate debentures, and commercial paper. Their primary objective is capital preservation and steady income generation, offering lower volatility than equities though still exposed to interest rate risk and credit risk.',
  '["Equity funds invest in company shares for capital growth", "Debt funds invest in bonds and government securities for income and stability", "Equity carries higher market risk and volatility", "Debt carries lower risk but is subject to interest rate and credit risk"]'::jsonb,
  'sheet',
  'basic',
  'How would a rise in interest rates affect the NAV of a long-duration debt fund?',
  'approved',
  true,
  4
from public.topics where slug = 'mutual-funds-part-1'
on conflict (external_id) do update set
  question_text = excluded.question_text,
  expert_answer = excluded.expert_answer,
  key_points = excluded.key_points,
  followup_hints = excluded.followup_hints,
  status = excluded.status,
  include_in_pdf = excluded.include_in_pdf,
  display_order = excluded.display_order,
  updated_at = now();

insert into public.questions (external_id, topic_id, question_text, expert_answer, key_points, key_points_source, difficulty, followup_hints, status, include_in_pdf, display_order)
select
  'MF-005',
  id,
  'What is an index fund, and how does it differ from an actively managed fund?',
  'An index fund is a passively managed mutual fund designed to replicate the portfolio composition and performance of a specific market index, such as the Nifty 50 or S&P BSE Sensex. The fund manager does not select individual stocks; they simply hold the index components in the exact weights of the index. In contrast, an actively managed fund employs a fund manager and research team who select stocks aiming to outperform the benchmark index. Because of passive replication, index funds typically have much lower expense ratios and lower portfolio turnover.',
  '["Index fund passively mirrors a specific market benchmark (e.g. Nifty 50)", "Active fund aims to beat the market benchmark via stock picking and timing", "Index funds have significantly lower expense ratios", "Index funds face tracking error while active funds carry fund manager risk"]'::jsonb,
  'sheet',
  'intermediate',
  'What is tracking error in an index fund, and what causes it?',
  'approved',
  true,
  5
from public.topics where slug = 'mutual-funds-part-1'
on conflict (external_id) do update set
  question_text = excluded.question_text,
  expert_answer = excluded.expert_answer,
  key_points = excluded.key_points,
  followup_hints = excluded.followup_hints,
  status = excluded.status,
  include_in_pdf = excluded.include_in_pdf,
  display_order = excluded.display_order,
  updated_at = now();