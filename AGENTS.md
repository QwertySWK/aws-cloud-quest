---
description: Always-on project rules for AWS Cloud Quest (Thai UI typography, component patterns, visual consistency, and verification gates).
---

# AWS Cloud Quest — Project Rules

Follow these standards on every edit across this repository. For full details and tables, see [DESIGN_RULES.md](./DESIGN_RULES.md). When building or modifying modules, stages, Mini-Boss Labs, Boss Questions, or Glossary entries, activate the `aws-cloud-quest-module-builder` skill in `.agents/skills/aws-cloud-quest-module-builder/SKILL.md`.

## Non-Negotiable UI & Copy Standards

1. **Thai Typography & Line Budgets**
   - **Zero `text-pretty` or `text-balance`** anywhere in `src/**/*.tsx` (Chromium mis-segments Thai).
   - **Intro paragraphs (`max-w-4xl`)**: `<= 95` chars stay on 1 desktop line (no forced `<br />`); `> 95` chars break at natural clause boundaries (`และ...`, `พร้อม...`, `โดย...`) with `<br className="hidden sm:inline" />`.
   - **Callout banners (`bg-indigo-50/60`, `bg-amber-50/70`) & Micro-Check questions**: keep concise (`<= 95` chars for callouts, `<= 74` chars for Micro-Check questions = 1 crisp desktop line, no forced `<br />`).
   - **Narrow cards (2–3 cols / side panels)**: write tight copy (`<= 38` chars/line) using `whitespace-pre-line` + `\n` at natural Thai clauses.
   - **2-column Micro-Check options (`sm:grid-cols-2`)**: `<= 42` chars (1 crisp line).
   - **Boss Questions (`bossQuestions.ts`)**: `scenarioTh <= 85` chars (1 natural line), `questionTh <= 55` chars (1 full line), `explanationTh <= 85` chars (1 crisp line).
   - **Glossary cards (`src/data/glossary.ts`)**: natural Thai in 2 crisp lines (`\n`), target `<= 48` chars/line (Vitest ceiling `<= 55` chars/line); prefer full AWS terms (`Availability Zone`) over cramped abbreviations (`AZ`) when space permits.
   - **Alignment & Line-Height**: `text-center` only for short 1–2 word icon cards/KPIs/result headers; `text-left` + `leading-relaxed` for all body text, scenarios, questions, options, and explanations.

2. **Structured Components & Clean Tech Terms**
   - Always use `<LabelBlock />` from `src/components/ui/TextBlocks.tsx` for labeled info blocks (`เทียบให้เห็นภาพ`, `เหมาะกับใคร`, `จุดเด่น`, `ตัวอย่าง`, `ใช้เมื่อ`, `เคล็ดลับออกสอบ`) so labels sit on their own top line.
   - Always use `<ServiceChipList items={[...]} />` for lists of 2+ services/examples instead of `'A · B · C'` strings (prevents dangling middots).
   - Keep standard English tech & RPG/UI terms (`Level` / `Lv.`, `Rank` / `Cloud Rank`, `Boss Skills`, `Coins` / `Coins Wallet`, `Profile`, `Sync`, `Login`, `Feature`, `Project`, `Startup`, `Browser`, `Disk`, `Refresh`, `Network`, `Server`, `Web Server`, `Firewall`, `Packet`, `Port`, `Patch`, `Hardware`, `Software`, `Script`, `Portal`, `Hacker`, `Support 24/7`) in clean English — **never** write clunky Thai transliterations (`เลเวล`, `โปรไฟล์`, `ซิงก์`, `ช้อยส์`, `ล็อกอิน`, `ฟีเจอร์`, `โปรเจกต์`, `สตาร์ทอัพ`, `เบราว์เซอร์`, `รีเฟรช`, `ดิสก์`, `เน็ตเวิร์ก`, `เซิร์ฟเวอร์`, `ไฟร์วอลล์`, `แพตช์`, `แพ็กเก็ต`, `พอร์ต`, `ฮาร์ดแวร์`, `ซอฟต์แวร์`, `สคริปต์`, `แฮกเกอร์` — enforced project-wide by Vitest, except inside `pronunciationTh`), no redundant Thai `(...)` translations, and add `whitespace-nowrap` on short buttons/badges/titles.
   - Never duplicate persistent Navbar metrics (like `XP`) inside Hero banners or stage headers.

3. **Visuals, Theme Contrast & Real Data**
   - Use clean **Flat Geometric Vector SVG** (Brilliant.org style); never add AI-generated `.jpg`/`.png` artwork.
   - All primary CTA buttons and active amber tabs/pills MUST use **`bg-amber-500 text-slate-950`** in both Light and Dark mode (never `bg-amber-500 text-white` and never flip to dark/black in Light Mode).
   - Use real data (Natural Earth 110m map, real AWS S3 US-East pricing tiers, AWS Thailand Region `ap-southeast-7`, CLF-C02 accuracy).

4. **Workflow & Verification Gate**
   - Build and polish **one module at a time** for user review before starting the next.
   - Never push to GitHub without explicit user confirmation.
   - Before finishing any change: run `npm test` (100% pass, including all `DESIGN_RULES.md` automated guardrails) and `npm run build` (0 TypeScript errors, every JS chunk `< 500 kB`).
