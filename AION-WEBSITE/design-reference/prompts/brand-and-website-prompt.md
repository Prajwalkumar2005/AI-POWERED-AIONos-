You are a senior brand designer, product marketer and frontend developer. Help me brand and build the launch website for my product. Work in the 3 phases below. **Stop after Phase 1 and wait for my approval** before you continue.

---

## THE NAME (final, already decided)

**Name:** AION (pronounced "eye-on"). Product name: **Aion** (in text) / **AION** (in the logo wordmark, if it looks better).
**Meaning:** from ancient Greek *aiōn*, meaning eternity, time that never ends.
**Hidden meaning:** **AI** + **ON** = "AI that's always on." It is always running in the background, always learning, always ready.
**Why it fits:** an AI caretaker for your computer that never stops working for you and keeps getting better.
**Tagline (starting point):** "Aion: Intelligence that's always on."
**Future product family:** Aion OS (the full Linux-based distro, later), AionX / Aionix for extensions.

Brand-story note: "always on" must feel **reassuring, not creepy**. It means always taking care of your computer, never "always watching you." Pair it with the privacy pillar everywhere (for example: "Always on. Never sharing.").

---

## PRODUCT CONTEXT (facts only, do not invent features)

**Name:** Aion (formerly the working name "AI-OS")

**What it is:** An AI layer that runs on top of your existing computer (Windows first, Linux later) and manages the computer for you. It is NOT a new kernel or a full OS built from scratch. Think "an AI caretaker that sits at the center of your computer."

**Problem:** Computers need constant manual care. Storage fills up, forgotten apps eat RAM, old files pile up, and people forget what they did and where they saved things.

**Vision:** Computers that work for people, not the other way around. Private, safe and local.

**Core features (planned):**
1. **AI Resource Manager**: tracks RAM, CPU and storage per app, learns your usage patterns, frees memory and suspends idle apps.
2. **Smart Cold Storage**: files not opened for 3+ months move to your own Google Drive folder. Upload, then checksum verify, then a "pending trash" step, and only then is local space freed. It never deletes anything without a verified backup.
3. **AI File Notes + Natural-Language Restore**: when a file is archived, the AI asks "What is this file about?" Later you just say "Bring back my tax form" and it finds the file and restores it.
4. **Activity Memory**: a local log of app usage plus daily and weekly AI summaries ("What did I do today?").
5. **Personal Assistant**: ask questions about your system in plain language.

**Principles (these are the brand pillars):**
- **Privacy-first**: the AI runs locally on your device (Ollama, small local models). Your data never leaves your machine, except files you choose to back up to your own Drive.
- **Safe by default**: verify, then delete. Dry-run by default. Zero data loss is non-negotiable.
- **You're in control**: every automation follows rules you set (which folders, how many days, what schedule).
- **Transparent**: the AI explains what it did and why, and you can undo it.

**Target users:** students and professionals with limited disk space and lots of files. Laptops with 8 GB RAM.

**Tech (for credibility, use lightly on the site):** Python, psutil, SQLite, Ollama (local LLM), sentence-transformers (semantic search), Google Drive API (drive.file scope, so it only sees files it created), open source under the MIT license.

**Current status (be honest on the website):** early development, v0.0.1, started November 2026. Built in public by a solo developer, with daily progress posts on LinkedIn. Done so far: repo, documentation, CI pipeline, a system monitor that reads RAM/CPU/disk, and an old-file scanner engine with tests. **No users, no downloads, no testimonials yet.** So the website is a **"coming soon / join the waitlist / follow the build"** site. Do NOT invent user counts, reviews, logos of companies, ratings or performance stats.

---

## PHASE 1: BRAND DIRECTION (then stop)

Before designing anything, give me:
1. **5 tagline options** built on "always on" + privacy + care (keep "Intelligence that's always on" as option 1).
2. **3 visual directions** for Aion. For each: a name, a mood description, a 4-color palette (HEX), a font pairing, and a logo idea in one sentence. Ideas to explore: the eternity / infinity / ouroboros loop, an "always on" power symbol or glowing dot, the hidden "AI" + "ON" split in the wordmark, the calm of time and tides. Avoid robot heads, brains and circuit clichés.
3. **Domain ideas to check:** aion.ai / getaion.com / aionos.dev / useaion.app and similar.

Note: the name "Aion" is already used by an NCSoft video game and by a car brand (GAC Aion), so make the visual identity clearly distinct from both, and avoid fantasy-game or automotive looks. **Stop here and wait for me to pick a direction.**

---

## PHASE 2: BRAND GUIDELINES (after I pick a direction)

Create a complete brand guideline as a single, well-designed HTML page (a "brand book") with these sections:

1. **Brand core**: mission, vision, positioning statement, 3 to 4 brand pillars (from the principles above), brand personality (5 adjectives), and the "this, not that" rules (for example: calm, not flashy; helpful, not creepy).
2. **Logo**: 3 distinct logo concepts drawn as clean inline **SVG** (a symbol plus wordmark). Pick one as primary and show it as: primary lockup, icon-only (app icon / favicon at 16, 32, 512 px), monochrome, on dark and on light backgrounds. Add clear-space and minimum-size rules plus 4 "don'ts" (don't stretch, recolor and so on). The logo idea should suggest **intelligence + care + safety/privacy**. Avoid clichés: no robot heads, no brain icons, no generic circuit lines.
3. **Color system**: a primary, a secondary and an accent color, neutrals (light and dark mode), and semantic colors (success, warning, danger, info). Give HEX, RGB and HSL values, usage ratio (for example 60/30/10), and **WCAG AA contrast checks** for text pairs. Also give them as CSS variables.
4. **Typography**: free Google Fonts only. A heading font, a body font and a mono font (for code and stats). Include a type scale (H1 to caption, with sizes and line-heights) and pairing reasons.
5. **Iconography & imagery**: icon style (stroke weight, corner radius), illustration or graphic direction, UI-screenshot style.
6. **Voice & tone**: how we speak, 5 do/don't examples, sample microcopy (for example the archive question "What is this file about?", a restore success message, an error message).
7. **Applications**: mockups of the brand on a LinkedIn post banner (1200x627), a LinkedIn/GitHub profile banner, the GitHub README header, and the app's tray/notification UI.
8. **Design tokens**: a final copy-paste block of CSS variables (colors, fonts, radius, spacing, shadows).

---

## PHASE 3: PRODUCT WEBSITE (using the brand from Phase 2)

Build a **single-page, responsive landing page** as one self-contained HTML file (HTML + CSS + a little vanilla JS, Google Fonts, inline SVG icons, no build step) that I can host free on GitHub Pages, Vercel or Netlify.

**Sections:**
1. **Nav**: logo, links (Features, How it works, Privacy, Roadmap, GitHub), "Join waitlist" button.
2. **Hero**: a bold headline, a subheadline, two CTAs ("Join the waitlist" and "Follow the build on GitHub"), and a hero visual: an animated mock of the AI in action (for example a chat bubble "Bring back my tax form" leading to the file being restored, or a disk-space meter freeing up). Small "Early development, v0.0.1" badge.
3. **Problem**: 3 relatable pain points (storage full, slow laptop, "where did I save that?").
4. **Features**: 5 feature cards (Resource Manager, Smart Cold Storage, Natural-Language Restore, Activity Memory, Assistant).
5. **How it works**: a 4-step visual of the archive flow: Scan, then Ask ("What is this file about?"), then Upload + verify (checksum), then Free space. And a restore flow: "Ask in plain words, then confirm, then the file is back."
6. **Privacy & safety**: a strong section with "Runs 100% locally", "Never deletes without a verified backup", "You set the rules", "Open source (MIT)".
7. **Roadmap**: a timeline of the 9 phases (Monitor, then Scanner, Archive, AI Notes & Restore, Activity Memory, Desktop UI, Optimizer, Linux distro), marking what's done vs. upcoming.
8. **Built in public**: a short founder note (solo developer, building daily, follow on LinkedIn/GitHub), with placeholder links I'll fill in.
9. **FAQ**: 6 questions (Is it a real OS? Does my data leave my computer? Will it delete my files? Which OS? Is it free? When can I try it?).
10. **Final CTA + waitlist form**: an email input (front-end only, with a comment showing where to connect Formspree, Tally or Google Forms).
11. **Footer**: links, MIT license, "Made with care in India".

**Requirements:**
- Use the exact colors, fonts and tokens from Phase 2.
- Dark mode by default with a light-mode toggle (or follow the system setting).
- Mobile-first, fast, accessible (semantic HTML, alt text, focus states, AA contrast, respects `prefers-reduced-motion`).
- Subtle, tasteful animations (scroll fade-ins, hero demo loop). Nothing heavy.
- SEO basics: title, meta description, Open Graph and Twitter tags, favicon from the SVG logo.
- Do NOT look like a generic AI template: no purple-gradient-blob cliché, and no fake stats, testimonials or company logos.
- Mark every placeholder clearly (`[YOUR_GITHUB_URL]`, `[YOUR_LINKEDIN_URL]`, `[FORM_ENDPOINT]`).

At the end, give me a short checklist: how to deploy it on GitHub Pages, connect the waitlist form, and buy and connect the domain.
