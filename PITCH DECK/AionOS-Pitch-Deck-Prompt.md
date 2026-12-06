# Prompt: AionOS pitch deck (Shark Tank style)

Copy everything below the line into your AI slide tool (Claude, ChatGPT, Gamma, Canva, Adobe Express or similar). Before you paste it, fill in the four items marked `[FILL IN]`.

---

You are an expert pitch-deck designer and startup storyteller. Create a **16:9 PowerPoint pitch deck (PPTX)** for **AionOS**, a student startup project, to be presented on a Shark Tank style stage. Write speaker notes for every slide. Use only the facts given below. Do not invent users, revenue, sign-ups, partners, awards, quotes, valuations or statistics. Where a fact is missing, leave a visible placeholder in square brackets.

## 1. Who is presenting

- **Founder:** Prajwalkumar Methe (solo founder)
- **Background:** Student, Department of Artificial Intelligence and Data Science (AIDS), D Y Patil College of Engineering, [FILL IN: campus/city, e.g. Akurdi, Pune], [FILL IN: year of study, e.g. Second Year B.E.]
- **Status:** A student project with a startup plan. It is **not a registered company yet**. Present AionOS as the product and project name. Do not use "Inc.", "Pvt. Ltd." or a made-up company name. Where a slide asks for "company", say "project" or "startup project".
- **Roles (all held by the founder):** product, engineering (Python and web), brand and design, research.
- **How it is built:** built in public on LinkedIn, solo, with AI coding assistants (Claude) used to move faster. Say this openly; it fits an AI product.
- **Links:** website https://aionos-three.vercel.app · code https://github.com/Prajwalkumar2005/ai-powered-os · LinkedIn https://www.linkedin.com/in/prajwalkumarmethe/

## 2. The product, in facts

- **Name:** AionOS. The name combines *aion* (Greek for "eternity") + AI + ON + OS.
- **Tagline:** "Intelligence that's always on."
- **Privacy line:** "Always on. Never sharing."
- **What it is:** an AI layer that sits on top of the laptop's operating system and takes care of the computer for the user. It frees memory and storage, moves forgotten files to the user's own Google Drive, and brings them back when the user asks in plain words. The AI is designed to run on the device, so personal data never leaves the laptop.
- **Honest framing:** today it is an AI layer on top of Windows, not a new kernel. The long-term goal is a full AionOS built on Linux (see the roadmap).
- **Core principles:** privacy first (local AI, no account); safe by default (never deletes without a verified backup); user in control (every automation follows rules the user sets); transparent (the AI explains what it did and why, and every action can be undone). The design rule is **"the AI proposes, tested code acts"**: the AI suggests and explains, ordinary tested code performs the action, and the user sees a preview first.

### Planned features (label every one as Planned or In progress)

1. **Resource manager** (in progress): tracks RAM, CPU and storage for every app and pauses apps left idle.
2. **Smart cold storage** (in progress): files unused for 3+ months move to a folder in the user's own Google Drive. Space is freed only after the upload is verified with a checksum, and files sit in a pending trash first.
3. **Ask for any file** (planned): "Bring back my tax form" finds the file by meaning, not by name.
4. **Activity memory** (planned): "What did I do on Tuesday?" answered from app names and window titles, with **no screen recording**, plus daily summaries by the local AI.
5. **Explain my computer** (planned): "Why is my laptop slow?" gets a plain answer and one fix button.

### What is built and working today (real, verifiable traction)

- Project started **19 November 2026**; 34 commits on GitHub so far.
- **Live product website** at https://aionos-three.vercel.app, built with Next.js 16, TypeScript, Tailwind CSS and shadcn/ui, auto-deployed on Vercel on every GitHub push. It has a waitlist form backed by Supabase (PostgreSQL with row-level security), Resend confirmation emails and Cloudflare Turnstile spam protection. The waitlist database is not connected yet, so there are **no sign-ups to report**.
- **Python core (early stage):** a system monitor that reads RAM and disk usage (psutil), and a read-only scanner that finds files unused for 90+ days and safely skips locked files. Tested on a sandbox of dummy files, never on real user files.
- **Engineering quality:** automated tests (pytest, 3 of 3 passing), Ruff linting, and a GitHub Actions CI pipeline on every push.
- **Groundwork:** a 32-page brand guidelines book, 8 product and architecture documents (PRD, architecture, security, testing, roadmap), and a market study.
- **Build in public:** daily progress logs and LinkedIn posts (Day 2 and Day 3 published).
- Not built yet: the AI features, Google Drive archiving, file restore and the desktop app. Say so clearly.

## 3. Market facts (as of November 2026; cite the source in small text on the slide)

- Desktop OS share worldwide: Windows about 76%, Apple about 17%, Linux about 4.5% (StatCounter, Sept 2026).
- Desktop OS share in India: Windows about 82%, **Linux about 10.5%**, more than twice the world rate (StatCounter, Sept 2026).
- Windows 10 support ended in October 2025. **240 million** (Canalys) to **400 million** (PIRG) PCs may be scrapped because they cannot run Windows 11. These are forecasts.
- Zorin OS 18, a Windows-like Linux, reached **2 million downloads in under 3 months**, about 75% of them from Windows PCs. People will switch when it feels familiar.
- India PC market: a record **15.9 million** PCs shipped in 2025 (IDC), and rising memory prices are making laptops more expensive in 2026.
- New "AI operating systems" target expensive new hardware: Microsoft Copilot+ PCs need 16 GB RAM and a special AI chip; Google's new laptop OS reportedly needs 12 GB for its AI features.
- Microsoft's Recall (screenshots of everything you do) was made opt-in after a privacy backlash. Users want AI help but do not trust the vendor.

## 4. Competitors (for one comparison slide)

| Competitor | Their weakness = AionOS's opening |
|---|---|
| Windows 11 + Copilot+ | Needs a new 16 GB PC; trust problem after Recall |
| Google's new laptop OS | Reportedly 12 GB RAM; AI depends on Google's cloud |
| Apple macOS | Expensive hardware |
| KORA (AI Linux desktop startup, unveiled Nov 2026, due 2027) | Closest competitor; built for premium Snapdragon laptops; closed core; paid subscription planned |
| Zorin OS, Linux Mint | No AI caretaker; the user still does the maintenance |
| Primebook, JioBook (India) | Cheap laptops with limited Android-based software; possible partners |

**AionOS positioning:** "The AI operating system for the laptop you already own." It runs on 8 GB RAM, works offline, keeps data on the device, and makes an old laptop fast and tidy again. India first.

## 5. Business plan (label all targets as goals, not results)

- **Revenue model:** free and open-source core; **Pro** one-time payment for individuals (extra storage providers, family devices, priority fixes); **Team & School** edition for colleges, labs and offices (central rules, health reports, support); **Partner licence** for laptop makers and refurbishers who preinstall AionOS. No subscription for the AI itself, because it runs on the user's own laptop.
- **Go-to-market, in order:** (1) students and developers through build-in-public posts; (2) engineering colleges, starting with reviving one computer lab of old PCs as a case study; (3) laptop refurbishers in India; (4) budget laptop brands; (5) government and education tenders later.
- **Roadmap (three stages):** Stage 1, now to month 6: AionOS app for Windows. Stage 2, months 6 to 12: AionOS app for Linux plus a downloadable "AionOS Preview" built on an existing image-based Linux. Stage 3, year 2 onward: AionOS preinstalled on partner laptops.
- **Goals:** month 3: first demo video and 500 waitlist sign-ups. Month 6: 100 weekly users of the Windows app, zero files lost. Month 12: AionOS Preview released, 5,000 downloads, one college lab. Month 24: 25,000 weekly users, one hardware or refurbisher partner, first paying team.
- **Three demos to show next:** "20 GB back in 2 minutes" (scan and archive), "Bring back my tax form" (search by meaning), "Why is my laptop slow?" (explain and fix).
- **Main risks and answers:** losing a user's file (verify before delete, pending trash, dry run by default); big companies copying the idea (stay on the low-cost, 8 GB, offline, open-source side); a solo founder's limited time (ship small features first, find a co-builder before the Linux stage); wrong AI answers (AI proposes, tested code acts); name conflicts (trademark search before any paid launch).

## 6. The ask

[FILL IN: what you are asking the sharks for. If you are not asking for money, use: "Mentorship from people who have built OS or hardware companies; one college computer lab for a free pilot; cloud and AI credits; and introductions to laptop refurbishers." If you add a money ask, give the amount and what it pays for. Do not add an equity percentage or valuation unless you have worked one out.]

## 7. Slide order (about 15 slides)

Cover these 8 points first, then answer the 5 investor questions. Use one idea per slide, short headlines, and no more than about 30 words of body text per slide.

1. **Title:** AionOS logo, the tagline, "A student startup project by Prajwalkumar Methe", the department and college, and the website link.
2. **Elevator pitch:** the 30 to 60 second pitch as one bold paragraph. Put the full script in the speaker notes.
3. **Overview:** what AionOS does, in three icons: free space, find any file, explain my laptop.
4. **The problem:** storage full again; a slow laptop for no clear reason; "Where did I save that file?"; and the bigger trend of millions of working laptops being thrown away.
5. **Why it matters:** the market facts, shown as three to four big numbers with sources.
6. **The solution:** AionOS and the "AI proposes, tested code acts" rule, with a simple flow diagram: Scan → AI suggests → User approves → Verified action → Undo available.
7. **Why AI, and why AionOS:** the comparison table (AionOS vs Windows vs normal Linux) on: looks after itself, runs on old hardware, private by design, every action can be undone, fixes its own problems.
8. **Product today:** a screenshot or mockup of the live website, the built-vs-planned checklist, and the tech stack logos. Label any product screen that is not real as "Concept".
9. **Competitors:** the competitor table, with AionOS placed in the "affordable + private + offline" corner of a 2x2 chart.
10. **Business model:** the four pricing tiers.
11. **Go-to-market and scale:** the five channels and the three-stage roadmap on a timeline.
12. **Goals and milestones:** the month 3, 6, 12 and 24 goals, clearly marked "Goals".
13. **Vision and mission:** use the statements below.
14. **Founder:** photo placeholder, name, department, college, roles, and "built in public" with the GitHub and LinkedIn links.
15. **Why invest, partner or buy:** five reasons, then the ask.
16. **Thank you:** logo, tagline, website, a QR code to the website, and contact details.

### Draft statements to use (the founder can edit)

- **Vision:** "A world where every laptop, even an old one, takes care of itself, with AI that stays private and works for its owner."
- **Mission:** "We are building an open-source, offline AI layer that runs on everyday 8 GB laptops, frees space and memory safely, finds any file from a plain sentence, and never sends personal data to the cloud."
- **Elevator pitch (about 45 seconds):** "Every laptop slows down and fills up, and we waste hours cleaning it and hunting for files. The new AI computers from Microsoft and Google fix this only if you buy a new, expensive machine and trust them with your data. Meanwhile, hundreds of millions of working laptops are being thrown away. AionOS is the AI operating system for the laptop you already own. It runs on 8 GB of RAM, works offline, and keeps your data on your device. It frees space by moving old files to your own Google Drive, brings them back when you ask in plain words, and explains why your laptop is slow. The AI suggests, tested code acts, and every action can be undone. I'm Prajwalkumar Methe, an AI and Data Science student at D Y Patil College of Engineering. The website is live and the core is in development. We start with students and college labs in India."

### The five questions this deck must answer

1. What problem are you solving? (slides 3–4)
2. Why does this problem matter? (slide 5)
3. Why is your AI product the right solution? (slides 6–8)
4. How will this become a scalable business? (slides 10–12)
5. Why should someone invest in, partner with or buy your product? (slide 15)

## 8. Design rules (follow the AionOS brand)

- **Colours:** Ink black `#0A0A0A` background (dark theme), Paper white `#FAFAFA` text, Lime `#C6F432` as the **only** accent colour, used once or twice per slide for the key number or word. Grey `#6B7280` for secondary text. On a light slide, use Lime ink `#4D6B00` for lime-coloured text.
- **Fonts:** Sora (headings, semibold), Manrope (body), IBM Plex Mono (labels, numbers, small captions). All are free Google Fonts.
- **Logo:** the AionOS wordmark: "AI", then a lime toggle switch shaped like an "O" in the ON position, then "N", then "OS" cut out of a solid rounded square. If the logo files are available, use `aionos-logo-on-dark.svg` on dark slides. Do not redraw the logo differently.
- **Style:** minimal, lots of empty space, big numbers, thin lines, rounded corners, no clip-art, no stock "robot brain" images, and no Windows-like logos. Photos (if used): moody desks and laptops at night, dark and calm.
- **Honesty markers:** a small status pill ("Live", "In progress", "Planned", "Concept", "Goal") wherever a feature or number appears.
- **Speaker notes:** two to four sentences per slide, in simple spoken English, for a three-to-five-minute pitch.

## 9. Also produce

- A one-paragraph summary of the deck for an email or LinkedIn.
- The five hardest questions a shark might ask, with short honest answers. For example: "Why would anyone leave Windows?", "What if Microsoft copies you?", "You're one student, how will you build an OS?", "How do you make money if it's free?", "Has anyone used it yet?"
