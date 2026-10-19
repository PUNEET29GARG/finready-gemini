-- FinReady Release 1: Initial Schema Migration
-- Includes profiles, content, interviews, history, settings, safety, and triggers

-- 1. PROFILES (Users and Roles)
create table if not exists public.profiles (
id uuid references auth.users on delete cascade primary key,
email text,
full_name text,
role text not null default 'learner' check (role in ('learner', 'admin')),
default_answer_mode text not null default 'speak' check (default_answer_mode in ('speak', 'type')),
read_aloud boolean not null default true,
weekly_goal smallint not null default 5 check (weekly_goal between 1 and 14),
blocked_until timestamptz,
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
);

-- 2. TOPICS (Finance Subject Areas & Neutral Parts)
create table if not exists public.topics (
id uuid primary key default gen_random_uuid(),
slug text unique not null,
name text not null,
description text,
group_name text,
part_label text,
part_title text,
tile_initials text not null default 'FN',
tile_colour text not null default 'orange' check (tile_colour in ('orange', 'blue', 'red', 'neutral', 'dark')),
status text not null default 'live' check (status in ('draft', 'live')),
display_order integer,
question_mode text default 'count' check (question_mode in ('count', 'all')),
questions_per_interview smallint default 5 check (questions_per_interview between 1 and 20),
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
);

-- 3. IMPORT BATCHES (Audit for Content Imports)
create table if not exists public.import_batches (
id uuid primary key default gen_random_uuid(),
admin_id uuid references public.profiles(id) on delete set null,
file_name text not null,
rows_new integer not null default 0,
rows_changed integer not null default 0,
rows_unchanged integer not null default 0,
rows_error integer not null default 0,
rows_approved integer not null default 0,
rows_to_review integer not null default 0,
status text not null default 'confirmed' check (status in ('confirmed', 'cancelled', 'failed')),
created_at timestamptz not null default now()
);

-- 4. QUESTIONS (Reviewed Finance Question Bank)
create table if not exists public.questions (
id uuid primary key default gen_random_uuid(),
external_id text unique not null,
topic_id uuid references public.topics(id) on delete cascade not null,
question_text text not null,
expert_answer text not null,
key_points jsonb,
key_points_source text default 'sheet' check (key_points_source in ('sheet', 'ai_drafted', 'admin')),
difficulty text not null default 'basic' check (difficulty in ('basic', 'intermediate', 'advanced')),
followup_hints text,
status text not null default 'approved' check (status in ('draft', 'in_review', 'approved', 'retired')),
include_in_pdf boolean not null default false,
display_order integer,
source_reference text,
review_by date,
last_import_batch_id uuid references public.import_batches(id) on delete set null,
created_at timestamptz not null default now(),
updated_at timestamptz not null default now()
);

-- 5. INTERVIEW SESSIONS (Active and Completed Mock Interviews)
create table if not exists public.interview_sessions (
id uuid primary key default gen_random_uuid(),
user_id uuid references public.profiles(id) on delete cascade not null,
topic_id uuid references public.topics(id) on delete set null,
practice_option text not null default 'topic' check (practice_option in ('topic', 'mixed')),
status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
version integer not null default 1,
settings_snapshot jsonb not null default '{}'::jsonb,
question_plan jsonb not null default '[]'::jsonb,
current_position integer not null default 0,
ai_responses_used integer not null default 0,
followups_used integer not null default 0,
attempt_number integer not null default 1,
question_source text not null default 'bank' check (question_source in ('bank', 'ai_custom')),
started_at timestamptz not null default now(),
updated_at timestamptz not null default now(),
completed_at timestamptz,
expires_at timestamptz not null default (now() + interval '90 days')
);

-- 6. QUESTION ATTEMPTS (Learner Answers, Transcripts, Feedback)
create table if not exists public.question_attempts (
id uuid primary key default gen_random_uuid(),
session_id uuid references public.interview_sessions(id) on delete cascade not null,
user_id uuid references public.profiles(id) on delete cascade not null,
sequence_number integer not null,
kind text not null default 'main' check (kind in ('main', 'follow_up')),
parent_attempt_id uuid references public.question_attempts(id) on delete cascade,
question_id uuid references public.questions(id) on delete set null,
followup_text text,
answer_text text,
answer_mode text default 'text' check (answer_mode in ('text', 'voice')),
feedback jsonb,
topic_tag text,
score numeric,
rubric_scores jsonb,
prompt_version text,
status text not null default 'asked' check (status in ('asked', 'answered', 'feedback_ready', 'failed')),
idempotency_key text unique,
flagged_for_review boolean not null default false,
flag_reason text,
created_at timestamptz not null default now(),
answered_at timestamptz,
feedback_at timestamptz
);

-- 7. PERFORMANCE RECORDS (Lightweight 1-Year History Summary)
create table if not exists public.performance_records (
id uuid primary key default gen_random_uuid(),
user_id uuid references public.profiles(id) on delete cascade not null,
session_id uuid references public.interview_sessions(id) on delete set null,
topic_id uuid references public.topics(id) on delete set null,
practice_option text not null default 'topic',
attempt_number integer not null default 1,
completed_at timestamptz not null default now(),
questions_answered integer not null default 0,
followups_answered integer not null default 0,
overall_score numeric,
rubric_scores jsonb,
rubric_version integer,
expires_at timestamptz not null default (now() + interval '365 days')
);

-- 8. APP SETTINGS (Admin Configurable Settings with Bounds)
create table if not exists public.app_settings (
key text primary key,
value jsonb not null,
value_type text not null check (value_type in ('integer', 'boolean', 'text', 'string_array')),
min_value numeric,
max_value numeric,
description text,
updated_at timestamptz not null default now()
);

-- 9. ADMIN AUDIT LOG (Append-only Log of Admin Changes)
create table if not exists public.admin_audit_log (
id uuid primary key default gen_random_uuid(),
admin_id uuid references public.profiles(id) on delete set null,
action text not null,
target text not null,
old_value jsonb,
new_value jsonb,
created_at timestamptz not null default now()
);

-- 10. AI USAGE EVENTS (Metadata, Latency, Token Usage)
create table if not exists public.ai_usage_events (
id uuid primary key default gen_random_uuid(),
user_id uuid references public.profiles(id) on delete set null,
feature text not null check (feature in ('interview_feedback', 'key_points_draft', 'doubt', 'study_notes', 'stt', 'tts')),
provider text not null,
model text not null,
prompt_version text,
outcome text not null check (outcome in ('success', 'error', 'invalid_format', 'quota', 'blocked_by_limit', 'kill_switch', 'refused_scope')),
source_type text not null default 'live_ai' check (source_type in ('internal_bank', 'cache_exact', 'cache_semantic', 'live_ai')),
input_tokens integer,
output_tokens integer,
latency_ms integer,
created_at timestamptz not null default now()
);

-- 11. GUARDRAIL STRIKES (Misuse Tracking with Offending Text)
create table if not exists public.guardrail_strikes (
id uuid primary key default gen_random_uuid(),
user_id uuid references public.profiles(id) on delete cascade not null,
session_id uuid references public.interview_sessions(id) on delete set null,
category text not null check (category in ('abuse', 'injection', 'off_topic', 'length', 'advice_request')),
trigger_text text,
created_at timestamptz not null default now()
);

-- 12. RETENTION RUNS (Log of Daily Cleanup Jobs)
create table if not exists public.retention_runs (
id uuid primary key default gen_random_uuid(),
ran_at timestamptz not null default now(),
interviews_deleted integer not null default 0,
performance_records_deleted integer not null default 0,
conversations_deleted integer not null default 0,
status text not null default 'success' check (status in ('success', 'partial', 'failed'))
);

-- 13. PROMPT VERSIONS (Active and Versioned System Prompts)
create table if not exists public.prompt_versions (
id uuid primary key default gen_random_uuid(),
version text unique not null,
prompt_text text not null,
reference_strictness_mode text not null default 'expert_and_keypoints' check (reference_strictness_mode in ('expert_and_keypoints', 'keypoints_strict')),
is_active boolean not null default false,
created_at timestamptz not null default now(),
activated_at timestamptz
);

-- 14. AUTOMATIC PROFILE CREATION TRIGGER
create or replace function public.handle_new_user()
returns trigger as $$ begin insert into public.profiles (id, email, full_name, role) values ( new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''), 'learner' ) on conflict (id) do update set email = excluded.email, full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name); return new; end; $$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- 15. ROW LEVEL SECURITY (RLS) POLICIES
alter table public.profiles enable row level security;
alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.import_batches enable row level security;
alter table public.interview_sessions enable row level security;
alter table public.question_attempts enable row level security;
alter table public.performance_records enable row level security;
alter table public.app_settings enable row level security;
alter table public.admin_audit_log enable row level security;
alter table public.ai_usage_events enable row level security;
alter table public.guardrail_strikes enable row level security;
alter table public.retention_runs enable row level security;
alter table public.prompt_versions enable row level security;

-- Profiles: users read and update their own profile; admins can view all
create policy "Users can view own profile" on public.profiles
for select using (auth.uid() = id);

create policy "Users can update own profile preferences" on public.profiles
for update using (auth.uid() = id)
with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- Topics: anyone authenticated can view live topics
create policy "Authenticated users can view live topics" on public.topics
for select using (status = 'live');

-- Questions: learners can view approved questions
create policy "Learners can view approved questions" on public.questions
for select using (status = 'approved');

-- Interview Sessions: users can manage their own sessions
create policy "Users manage own interview sessions" on public.interview_sessions
for all using (auth.uid() = user_id);

-- Question Attempts: users manage their own attempts
create policy "Users manage own question attempts" on public.question_attempts
for all using (auth.uid() = user_id);

-- Performance Records: users view their own performance records
create policy "Users view own performance records" on public.performance_records
for select using (auth.uid() = user_id);

-- App Settings: users can read settings
create policy "Anyone authenticated can read app settings" on public.app_settings
for select using (auth.role() = 'authenticated');

-- Prompt Versions: authenticated users can read the active prompt
create policy "Anyone can read active prompt version" on public.prompt_versions
for select using (is_active = true);
