# Phase 2 brief: currency research on one topic (read-only)

Repo root: /home/user/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-
Today is 2026-12-07. This is a UC Berkeley Extension course, AI Foundations for Financial
Advisors, being readied for an early-2027 term. You research ONE topic (named in your prompt)
and write ONE findings file. You change no other file. No git writes.

Hard rules:
- Nothing from memory. Your training data predates the facts wanted. Every figure, name, date
  and claim must come from a page you opened in this run. If you cannot open it, write GAP and
  what would verify it. An invented or remembered citation is the worst possible output.
- Publisher's own page first (vendor docs and pricing pages, regulator sites, the paper itself).
  A secondary source is admitted only labelled as secondary.
- For each fact record: the claim in one sentence; the exact quoted line from the page; the URL;
  the date you read it; whether you read the page itself or only a search-result snippet;
  confidence H (primary read in full, or 2+ independent sources), M (one credible source or
  snippet of a primary), L (weak or aggregator).
- Use WebSearch and WebFetch (find them with ToolSearch if not loaded). Some hosts refuse
  automated reads; say so per URL rather than substituting recall.

Read first, to know what the course currently says: facts/FACTS.json (50 records; note each
record's id, value, retrieved date and applies_to) and the SOURCES.md records for your topic
(grep by keyword). Your job has two halves:

A. Re-verify: for every FACTS.json record in your topic, state HELD / MOVED (old -> new, quoted)
   / COULD NOT CONFIRM.
B. What is new since August 2026 that a financial advisor learning AI should now be taught, or
   that makes something currently on the pages obsolete. Rank by relevance to practicing
   advisors and CFP candidates, not by novelty. For each: what it is, the source, which session
   it would touch (0.1 setup; 1 how models work, tiers and cost; 2 prompting and daily
   workflows; 3 gathering and documenting client information, retrieval, notetakers;
   4 compliance, security, responsible use; 5 final project, maintenance), and what on the
   current page it would replace.

Also list the best sources of record for this topic going forward (official pages plus any
lesser-known but reliably accurate practitioner sources you actually opened and checked),
with one line on why each is trustworthy.

Write to docs/changes/2026-12-07-semester-overhaul/findings/P2-<topic-slug>.md.
Your final message: the path, counts of HELD / MOVED / COULD NOT CONFIRM, and the five most
important changes in one line each.
