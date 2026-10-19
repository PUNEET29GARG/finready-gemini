# FinReady Schema and Database Migrations Guide

## 1. Overview and Core Mental Model

This handbook is a complete, beginner-friendly guide to understanding and modifying the FinReady database.

Database platform: PostgreSQL (hosted on Supabase)
Project ID: urahygafkwgosdknwxpl
Region: ap-northeast-1 (Tokyo)

The Golden Rule of Database Changes:
Never change a table, column, or setting by manually clicking around in the cloud dashboard without saving the SQL code.
Every change to your database must exist as a numbered SQL file inside your repository (apps/web/supabase/migrations/). That way:
1. You have a permanent history of every change.
2. If the database is ever lost or needs to be recreated, you can re-run the numbered files in order.
3. Your team and version control stay in 100% sync with the cloud.

---

## 2. Table Summary (R1 Schema)

The database currently contains 13 core tables designed for Release 1:

1. profiles
Stores public learner and administrator profile data. Linked 1-to-1 with auth.users via the id primary key.
Key columns: id, email, full_name, role ('learner' or 'admin'), created_at, updated_at.

2. topics
Subject areas for interview practice (e.g., Mutual Funds, Investment Banking, Banking Operations).
Key columns: id, name, slug, description, display_order, group_name, part_number, is_active.

3. import_batches
Audit record for every spreadsheet upload of questions.
Key columns: id, filename, total_rows, imported_by, created_at.

4. questions
The reviewed question bank. Contains both questions and reference evaluation data.
Key columns: id, topic_id, question_text, difficulty, expert_answer, key_points, follow_up_hints, status, is_active.

5. interview_sessions
Tracks an ongoing or completed mock interview session.
Key columns: id, user_id, topic_id, status ('in_progress', 'completed', 'abandoned'), current_question_index, total_questions, started_at, completed_at.

6. question_attempts
The learner's recorded answer and Riya's grounded feedback for a specific question.
Key columns: id, session_id, user_id, question_id, answer_text, feedback (JSON), prompt_version, model, flagged_for_review.

7. performance_records
Long-term 1-year compact summary of completed interviews for progress tracking.
Key columns: id, user_id, session_id, topic_id, questions_attempted, total_questions, completed_at.

8. app_settings
Key-value configuration store for runtime settings that admins can tune without code deployments.
Key columns: key, value, description, updated_by, updated_at.

9. admin_audit_log
Records sensitive administrative actions (e.g., changing prompts, toggling settings, viewing reports).
Key columns: id, admin_id, action, target_type, target_id, details (JSON), created_at.

10. ai_usage_events
Tracks every AI call or internal cache hit for cost monitoring and provider quota accounting.
Key columns: id, user_id, session_id, event_type, provider, model, prompt_tokens, completion_tokens, latency_ms, created_at.

11. guardrail_strikes
Logs safety strikes starting from strike #1 with offending text for admin review.
Key columns: id, user_id, session_id, category, trigger_text, strike_number, created_at.

12. retention_runs
Audit log of daily automated data retention cleanup jobs.
Key columns: id, run_date, deleted_attempts_count, deleted_sessions_count, status, created_at.

13. prompt_versions
Stores versioned system prompts and evaluation templates in the database for automatic activation.
Key columns: id, version_tag, prompt_text, is_active, notes, created_by, created_at.

---

## 3. Automatic Profile Creation Trigger

How it works:
Supabase manages authentication inside a private system schema called auth (specifically in the auth.users table). When a learner signs up, Supabase writes a row to auth.users.

Both login methods trigger the exact same database event:
- Email OTP: Once the 6-digit verification code is entered and verified, a row is created in auth.users.
- Google OAuth: The moment the user approves the Google popup, a row is created in auth.users with their email and Google profile name.

The PostgreSQL Trigger:
We created a function called public.handle_new_user() attached to auth.users via an AFTER INSERT trigger.
Whenever a row enters auth.users, the trigger automatically executes with SECURITY DEFINER privileges (super-user authority) and copies:
- new.id -> public.profiles.id
- new.email -> public.profiles.email
- new.raw_user_meta_data->>'full_name' -> public.profiles.full_name
- default 'learner' -> public.profiles.role

Why this is important:
- No frontend race condition: The profile is created at the database level before the browser even finishes loading the home screen.
- Universal: Works identically whether the user logs in via Google, Email OTP, or future providers.
- Secure: The trigger runs with elevated system privileges, bypassing public permissions so learners cannot fake their own admin role on signup.

---

## 4. Complete Step-by-Step Guide: How to Add More Data, Tables, or Changes

Whenever you need to add a new table, add a new column, or insert initial seed data, follow this exact 5-phase procedure.

### Phase 1: Determine the next migration number
Look inside your apps/web/supabase/migrations/ folder:
- 001_initial_schema.sql (already created and applied)
- Your next file must be: 002_your_descriptive_name.sql
- The one after that will be: 003_your_descriptive_name.sql

Numbers must always have 3 digits with leading zeroes (001, 002, 003) so files sort in exact chronological order on every computer.

### Phase 2: Create the migration SQL file
Create a new file in apps/web/supabase/migrations/ (e.g., 002_seed_initial_content.sql).
Write your SQL statements inside.

Example for adding default settings and initial finance topics:
INSERT INTO public.app_settings (key, value, description)
VALUES 
  ('questions_per_interview', '5', 'Default number of questions per interview'),
  ('follow_ups_enabled', 'true', 'Whether Riya asks a contextual follow-up question')
ON CONFLICT (key) DO NOTHING;

### Phase 3: Run and test the SQL script in Supabase
1. Open your browser and go to your Supabase project:
   https://supabase.com/dashboard/project/urahygafkwgosdknwxpl
2. Click SQL Editor on the left navigation bar (icon looks like a terminal with >_).
3. Click + New query at the top.
4. Paste your SQL script into the query box.
5. Click the green Run button (or press Ctrl + Enter).
6. Look at the bottom of the editor:
   - Green message: "Success. No rows returned" means your SQL executed without errors.
   - Red message: If an error appears, read the line number and error message, fix the SQL in your local file first, and run it again.
7. Click Table Editor on the left sidebar to verify that your new table, new column, or new rows are present.
8. Rename the query tab in Supabase to match the file name (e.g., 002_seed_initial_content).

### Phase 4: Inspect your changes with Git
Before making a commit, always check what files were touched.

In PowerShell:
git status

What you should see:
Under "Untracked files", you should see your new migration file.

Rule: If you see .env or any secret files in git status, STOP immediately and do NOT proceed. Only migration files, documentation, and code should appear.

### Phase 5: Complete Layman Git Commit and Push Walkthrough

Here is the exact step-by-step process of saving your changes to Git and pushing them to GitHub:

Step 5.1: Stage the specific file
Staging tells Git: "I want to include this exact file in my next snapshot."
Run:
git add apps/web/supabase/migrations/002_seed_initial_content.sql

Step 5.2: Check your staging area
Run:
git status

What you should see:
Under "Changes to be committed", the file will appear in green text.

Step 5.3: Create the local commit
A commit takes a permanent, dated snapshot of your staged files with a clear message.
Run:
git commit -m "feat(db): add migration 002 seed initial content"

Step 5.4: Push the commit to GitHub
Pushing sends your local commit over the internet to your remote GitHub repository.
Run:
git push origin main

Step 5.5: Final verification
Confirm that your commit is recorded as the latest commit in your log:
git log -1 --oneline