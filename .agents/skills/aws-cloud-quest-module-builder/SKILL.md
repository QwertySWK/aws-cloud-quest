---
name: aws-cloud-quest-module-builder
description: >-
  Use when building a new module (Modules 5-10), editing lesson stages, authoring
  realistic AWS Console Mini-Boss Labs, writing or polishing Boss Questions,
  updating Glossary cards, or enforcing UI/typography standards in AWS Cloud Quest.
---

# AWS Cloud Quest — Module Builder & Project Workflow

## Overview

This skill is the complete runbook for authoring modules, interactive stages, AWS Console Mini-Boss Labs, Boss Battles, Glossary entries, and UI components in **AWS Cloud Quest** (React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + Vitest).

Every module follows the official **AWS Academy Cloud Foundations** syllabus (updated for **CLF-C02** accuracy), uses natural Thai explanations with clean English AWS terms, and must pass automated Vitest typography/UI guardrails before completion.

---

## Project Architecture Map

| Path | Responsibility |
| :--- | :--- |
| `DESIGN_RULES.md` / `AGENTS.md` | Permanent UI, typography, contrast, and data standards |
| `src/types/course.ts` | Core TS interfaces (`StageDefinition`, `StageProps`, `BossQuestion`, `GlossaryEntry`) |
| `src/components/GlossaryTerm.tsx` | Inline clickable glossary pill wired to `GlossarySideCard` |
| `src/components/ui/TextBlocks.tsx` | Shared `<LabelBlock />` and `<ServiceChipList />` primitives |
| `src/data/roadmap.ts` | 10-module roadmap metadata (`status`, `stageCount`, `estimatedMinutes`) |
| `src/data/glossary.ts` | Interactive Thai/EN glossary cards (`GLOSSARY_ENTRIES`, `GLOSSARY_MAP`) |
| `src/modules/module-XX/index.ts` | Stage registry (`MODULE_X_STAGES: StageDefinition[]`) |
| `src/modules/module-XX/stages/*.tsx` | Interactive stage components (SVG simulators, micro-checks, Mini-Boss Labs) |
| `src/modules/module-XX/bossQuestions.ts` | 12+ exam-real Boss Questions (`MODULE_X_BOSS_QUESTIONS`) |
| `src/components/illustrations/BossMonster.tsx` | Geometric Vector Boss SVG + metadata per `moduleNumber` |
| `src/App.tsx` | Lazy dynamic `import()` `MODULE_REGISTRY` for code-splitting |
| `src/tests/courseIntegrity.test.ts` | Course data integrity + automated `DESIGN_RULES.md` Vitest guardrails |

---

## Step-by-Step: Adding a New Module (e.g., Module 5–10)

Complete these 7 steps in order for every new module:

### 1. Plan Stages & Syllabus Mapping
- Map stages 1-to-1 to the official AWS Academy module sections (`Section X.1`, `Section X.2`, ...).
- Stage IDs MUST follow the `m{N}-stage-{K}` convention (e.g., `m5-stage-1`).
- Every stage MUST require an interactive action (simulator, sorting micro-game, checklist, or micro-check quiz) before calling `onComplete()` — never award free XP on click-next.
- When the official course includes a hands-on Lab for that module (e.g., VPC Lab in Module 5, EC2 Lab in Module 6), add it as the final stage with **`isMiniBoss: true`** (see Mini-Boss Lab Recipe below).

### 2. Author Stage Components (`src/modules/module-XX/stages/*.tsx`)
- Include clickable `<GlossaryTerm id="..." />` terms in the intro paragraph.
- Build crisp **Flat Geometric Vector SVG** visuals (Brilliant.org style) with real AWS data/architecture. Never add AI-generated raster images.
- Use **`<LabelBlock label="..." tone="..." />`** (tones: `amber | emerald | sky | rose | slate`) for every labeled callout (`เทียบให้เห็นภาพ`, `เหมาะกับใคร`, `จุดเด่น`, `ตัวอย่าง`, `ใช้เมื่อ`, `เคล็ดลับออกสอบ`).
- Use **`<ServiceChipList items={[...]} />`** for any list of 2+ services/examples — never `'Service A · Service B · Service C'`.
- Keep all active primary CTA buttons and active amber tabs **`bg-amber-500 text-slate-950`** in both Light and Dark mode.

### 3. Mini-Boss Lab Recipe (Realistic AWS Console Clickthrough)
Reference implementations: `src/modules/module-04/stages/Stage7IamLab.tsx`, `src/modules/module-05/stages/Stage7VpcLab.tsx`.
1. Mark stage definition with `isMiniBoss: true` (renders violet `Mini-Boss` pill on the stepper bar).
2. Top **Mini-Boss Header & 3 Interactive Quest Cards**:
   - `MINI-BOSS` badge + live `HP (3 - completedTasksCount)/3` bar + reset button + completion XP badge.
   - 3 clickable **Quest Cards** (click jumps directly to the right console view/tab) with 1-line title + live **Sub-checklist Chips** (`✓`) — never dense mixed-language paragraphs.
   - Inline **Least-Privilege / Security Warning Banner** whenever the learner adds an over-privileged or risky rule (e.g. `S3FullAccess` on `S3-Support` or `SSH 22` to `0.0.0.0/0` on `Web-SG`).
3. Simulated **AWS Management Console Window**: dark navy `#232F3E` top bar with `AWS` amber badge + service name + region (`Global` or `ap-southeast-7`), left navigation sidebar, guided **Next-Step Links** (`ต่อไป: ... →`), and a live **Test / Simulator View** featuring an **Active State Summary Bar** + symmetric test cards that verify the user's real config before defeating the Mini-Boss and calling `onComplete()`.

### 4. Write 12+ Exam-Real Boss Questions (`src/modules/module-XX/bossQuestions.ts`)
- Cover EVERY section of the module (`Section X.1` .. `Section X.N`) so stratified sampling (`selectBossQuestions`) balances across sections.
- Every question MUST have:
  - Unique ID: `m{N}-boss-{K}`
  - Exactly 4 distinct options and valid `correctIndex`
  - Valid `relatedTermIds` that exist in `GLOSSARY_MAP`
  - **Strict single-line copy budgets** (enforced by Vitest):
    - `scenarioTh`: **`<= 85` chars** (1 natural, fluent Thai sentence — no `\n`)
    - `questionTh`: **`<= 55` chars** (1 full line on desktop)
    - `explanationTh`: **`<= 85` chars** (1 crisp tutor-style summary — no `\n`)

### 5. Add Glossary Entries & Boss Monster Theme
- Add module glossary terms to `src/data/glossary.ts`:
  - `shortTh`: 1 short punchy headline (`<= 42` chars)
  - `explanationTh` & `analogyTh`: natural, conversational Thai in **2 crisp lines** (`\n`, `whitespace-pre-line`), target `<= 48` chars/line (Vitest hard ceiling `<= 55` chars/line); prefer full AWS terms (`Availability Zone`) over cramped abbreviations (`AZ`) when space permits.
- Add a themed Geometric Vector Boss in `src/components/illustrations/BossMonster.tsx` (`BOSS_META_BY_MODULE[N]` + `renderMonsterSvg` branch).

### 6. Wire Module Into App & Roadmap
- Register lazy loader in `MODULE_REGISTRY` inside `src/App.tsx`:
  ```ts
  'module-05': async () => {
    const [{ MODULE_5_STAGES }, { MODULE_5_BOSS_QUESTIONS }] = await Promise.all([
      import('./modules/module-05'),
      import('./modules/module-05/bossQuestions'),
    ]);
    return { stages: MODULE_5_STAGES, bossQuestions: MODULE_5_BOSS_QUESTIONS };
  },
  ```
- Update `src/data/roadmap.ts`: set `status: 'available'`, exact `stageCount`, and align `sectionTags` to the module's `X.1`..`X.N` syllabus tags.

### 7. Add Integrity Tests & Verify Before Completion
- Add a test case in `src/tests/courseIntegrity.test.ts` validating `MODULE_X_STAGES.length`, `MODULE_X_BOSS_QUESTIONS.length >= 12`, section coverage, and append the new module to unique ID, prefix, and Boss copy-budget checks.
- Run BOTH verification commands and inspect output before claiming completion:
  ```powershell
  npm test
  npm run build
  ```
- Confirm:
  - `npm test`: **100% pass** (all integrity + `DESIGN_RULES.md` guardrails)
  - `npm run build`: **0 TypeScript errors** and **every JS chunk `< 500 kB`**

---

## Copy & Typography Quick-Reference Contract

| Target | Exact Limit / Rule | Styling Requirement |
| :--- | :--- | :--- |
| Forbidden utilities | **0 occurrences** of `text-pretty` or `text-balance` | Automated Vitest check |
| Amber CTA / Active tab | Always **`bg-amber-500 text-slate-950`** | Zero `bg-amber-500` + `text-white` (Vitest check) |
| Intro `<p>` / Callouts (`max-w-4xl`) | `<= 95` chars = 1 line; `> 95` chars = `<br className="hidden sm:inline" />` | `text-left leading-relaxed` |
| Micro-Check question | `<= 74` chars (1 crisp line, no forced `<br />`) | `text-left font-bold` |
| Narrow card body | `<= 38` chars per line with `\n` | `whitespace-pre-line text-left leading-relaxed` |
| Glossary `explanationTh` / `analogyTh` | 2 lines max, target `<= 48` chars/line (Vitest `<= 55`) | Automated Vitest check |
| Clean English tech & RPG terms | Zero Thai transliterations (`เลเวล`, `โปรไฟล์`, `ซิงก์`, `ช้อยส์`, `ล็อกอิน`, `ฟีเจอร์`, `โปรเจกต์`, `สตาร์ทอัพ`, `ดิสก์`, `เน็ตเวิร์ก`, `เซิร์ฟเวอร์`, `ไฟร์วอลล์`, etc.) | Automated Vitest check across `src/` |
| 2-col Micro-Check options | `<= 42` chars (1 crisp line) | `text-left` |
| Boss `scenarioTh` | `<= 85` chars (1 natural line) | Automated Vitest check |
| Boss `questionTh` | `<= 55` chars (1 crisp line) | Automated Vitest check |
| Boss `explanationTh` | `<= 85` chars (1 crisp line) | Automated Vitest check |
| Labeled info blocks | Dedicated top label line | Use `<LabelBlock />` |
| Lists of 2+ services | Wrapping chip row, zero `'A · B'` middot strings | Use `<ServiceChipList />` (Vitest check) |
| Short English titles/tags | No redundant Thai `(...)` translations | Add `whitespace-nowrap` |

---

## Common Mistakes to Avoid

| Mistake | Why It Breaks UX / Tests | Correct Fix |
| :--- | :--- | :--- |
| Using `bg-amber-500 text-white` or dark-only amber | Fails contrast & Light/Dark consistency guardrail | Use `bg-amber-500 text-slate-950 hover:bg-amber-400` |
| Joining examples with `' · '` inside cards | Middot dangles awkwardly on line wrap | Pass array to `<ServiceChipList items={[...]} />` |
| Inline `<strong>ตัวอย่าง:</strong> ...` | Label squeezes line 1 and causes awkward wrap | Use `<LabelBlock label="ตัวอย่าง">...</LabelBlock>` |
| Long 120+ char `scenarioTh` or forced `\n` stubs | Creates awkward 2-line stubs under boss timer | Tighten to 1 fluent sentence `<= 85` chars |
| `items-stretch` on Boss battle grid when answered | Boss card stretches awkwardly tall when explanation opens | Keep `items-start` with fixed `lg:h-[468px]` + `lg:sticky` on Boss card |
| Static top-level import of module in `App.tsx` | Bloats main JS chunk past 500 kB | Always lazy-load via `MODULE_REGISTRY` dynamic `import()` |
| Pushing without user approval | Violates project workflow | Always verify locally (`http://localhost:5173/`) and wait for user approval before `git push` |
