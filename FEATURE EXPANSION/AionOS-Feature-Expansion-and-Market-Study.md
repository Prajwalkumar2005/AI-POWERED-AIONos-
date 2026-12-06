# AionOS: Feature Expansion and Market Study

**Date:** 26 November 2026 · **For:** Prajwalkumar Methe · **Status of AionOS:** v0.0.1, Day 3 of the build

This document answers five questions:

1. What is really happening in the operating system market right now?
2. Who are the competitors, and where is the gap for AionOS?
3. Which new features would actually work, how would each one work, and how can you prototype and demo it?
4. Where and how should AionOS be built to become a real OS?
5. How can it be sold and scaled?

Market numbers come from the sources listed at the end. Recommendations, scores, prices and timelines are my judgement, and I mark them as such.

---

## 1. The short answer

- **Do not fight Windows head-on.** Nobody has won that way in 30 years. Even Linux, which is free, holds about 5% of desktops worldwide.
- **There is a real opening right now.** Windows 10 support ended, hundreds of millions of PCs cannot run Windows 11, and many users are angry about Microsoft pushing AI into Windows. In the same year, memory prices are pushing laptop prices up.
- **Every new "AI OS" is aimed at expensive new hardware.** Microsoft Copilot+ needs 16 GB RAM and a special chip. Google's new laptop OS reportedly needs 12 GB. KORA, a startup that launched this month, is built for the newest Snapdragon chips.
- **The gap: the AI OS for the laptop you already own.** 8 GB RAM, works offline, private, makes an old machine last longer. India is a strong first market for this.
- **The path has three stages:** an app on Windows (what you are building now), then the same app plus an "AionOS Preview" built on top of an existing Linux system, then laptops sold with AionOS already installed.

---

## 2. Market facts

| Fact | Number | Why it matters to AionOS |
|---|---|---|
| Desktop OS share, worldwide (StatCounter, Sept 2026) | Windows about 76%, Apple about 17%, Linux about 4.5%, ChromeOS about 2.3% | Windows is dominant. A new OS grows by winning a specific group, not everyone. |
| Desktop OS share, India (StatCounter, Sept 2026) | Windows about 82%, **Linux about 10.5%** | India uses desktop Linux at more than twice the world rate. It is a friendlier first market. |
| PCs that may be scrapped after Windows 10 support ended (Oct 2025) | 240 million (Canalys estimate) to 400 million (PIRG estimate) | Working laptops that need a new OS. These are forecasts, not counts. |
| Zorin OS 18 (a Windows-like Linux) | 1 million downloads in about 5 weeks, 2 million in under 3 months; about 75% from Windows PCs | Proof that ordinary Windows users will try another OS when it looks familiar. Downloads are not the same as people who stayed. |
| Omarchy (a developer Linux by one well-known founder) | About 1.05 million downloads in year one | Proof that one person with an audience and a clear opinion can launch an OS. |
| India PC market | 15.9 million units in 2025 (IDC, a record); rising component costs in 2026 | A large, price-sensitive market. Expensive RAM makes "runs well on 8 GB" more valuable. |
| India education buying | One state project (ELCOT) drove education shipments up about 455% in Q1 2026 | Governments buy laptops in bulk. That is a route for a low-cost OS later. |
| Reaction to Microsoft's "agentic OS" plan (Nov 2025) | Strong public backlash; Recall was made opt-in after privacy criticism; reports say Copilot is being scaled back in places | Users want help from AI but do not trust the vendor. Trust is the product. |

**What these facts say together:** people are willing to leave Windows, the trigger is trust and old hardware, and nobody is yet serving the low-cost end with a good AI experience.

---

## 3. Competitor map

| Who | What they offer | Their weakness (your opening) |
|---|---|---|
| **Microsoft Windows 11 + Copilot+** | AI built into Windows; Recall (searchable screenshots of everything you do) | Needs 16 GB RAM and a special AI chip. Trust problem after Recall and the "agentic OS" backlash. |
| **Google "Googlebook OS"** (Android + ChromeOS merged, announced 2026) | Gemini AI across the laptop, sold on new laptops from big brands | Reportedly needs 12 GB RAM for the AI features. AI depends on Google's cloud. Only on new hardware. |
| **Apple macOS** | Polished, on-device AI | Expensive hardware. Not an option for most Indian students. |
| **KORA** (startup, unveiled 10 Nov 2026, release planned 2027) | A Linux desktop with built-in AI agents, a file system searchable by meaning, local models first | **Your closest competitor.** Built for Snapdragon X2 Elite laptops and a very large on-device model. Its special parts are closed source. Not out yet. Paid subscription planned. |
| **Zorin OS, Linux Mint** | Familiar-looking Linux for Windows switchers. Zorin sells a one-time "Pro" edition. | No AI caretaker. The user still does the maintenance. |
| **Omarchy, Bazzite, SteamOS** | Linux for developers or gamers | Narrow audiences. Not for ordinary users. |
| **Screenpipe** (startup), **Rewind** (bought by Meta in Dec 2025 and shut down) | Records your screen and audio all day so AI can search it | Recording everything feels invasive. Rewind's shutdown shows the risk of trusting a startup with that data. |
| **Primebook, JioBook** (India) | Very cheap laptops running Android-based systems | Android apps on a laptop are limited. Primebook is only now adding Linux app support. They need better software. They could be partners. |
| **BOSS Linux, Maya OS** (Indian government) | Government-made Linux systems used in departments and some states | Built for security and compliance, not for a great everyday experience. |

**Lessons from this map:**

1. **KORA proves the idea is fundable and timely.** It also means you cannot wait two years. But KORA is going for the premium end, with a closed core.
2. **Zorin and Omarchy prove a tiny team can reach a million users** if the first experience is good and the story is clear.
3. **Rewind proves "record everything" is fragile.** AionOS should remember what matters without filming the screen.
4. **Primebook and JioBook prove that cheap laptops need an OS partner.**

---

## 4. Positioning: where AionOS can be ahead

> **AionOS is the AI operating system for the laptop you already own.**
> It runs on 8 GB of RAM, works without internet, keeps your data on your device, and makes an old machine fast and tidy again.

Five things AionOS can do better than Windows and normal Linux:

| # | Promise | Windows today | Normal Linux today | AionOS |
|---|---|---|---|---|
| 1 | **Looks after itself** | You clean storage and close apps yourself | Same, plus the terminal | Does it for you, by your rules |
| 2 | **Runs on old, cheap hardware** | AI features need a new 16 GB PC | Runs, but has no AI help | AI help on 8 GB |
| 3 | **Private by design** | AI tied to a Microsoft account and cloud | Private, but no AI | Local AI, no account |
| 4 | **Every action can be undone** | No system-wide undo for AI actions | No | Undo is a system guarantee |
| 5 | **Fixes its own problems** | Troubleshooters rarely work | You search forums | Reads its own logs and proposes a fix |

Promise 5 matters most for the Linux stage. The top reason people go back to Windows from Linux is that something small breaks (Wi-Fi, printer, sound) and they cannot fix it.

---

## 5. An honest reality check

- **A new kernel is the wrong goal.** Linux has tens of thousands of drivers written over 30 years. Every successful new OS of the last 15 years (Android, ChromeOS, SteamOS, Zorin, KORA) is built on Linux. Your own PRD already says this.
- **Apps decide who wins.** People stay on Windows for MS Office, Tally, games and exam software. AionOS needs an honest answer: web apps, Linux versions, Android apps, and Windows apps through a compatibility layer. It will never be 100%.
- **Small local AI models make mistakes.** A model that fits in 8 GB cannot be trusted to act alone. Every feature below is designed so the AI proposes and ordinary, tested code does the action, with a preview and an undo.
- **"Winning" needs a realistic meaning.** A good target is 100,000 people using AionOS daily within three years. That would be a real company. It is not "beating Windows", and it does not need to be.

---

## 6. Feature expansion ideas

Each idea has: what it is, how it works, how it helps, how to prototype it, and how to demo it. "Proof" shows that someone has already done something similar.

Scores are my judgement: **Impact** on users, **Effort** to build, and whether it **runs on 8 GB**.

### Tier A: extend what you already have (next 1 to 3 months, on Windows)

| # | Feature | Impact | Effort | 8 GB |
|---|---|---|---|---|
| A1 | Disk Doctor | High | Low | Yes |
| A2 | Duplicate and junk finder | High | Low | Yes |
| A3 | Downloads auto-sorter | Medium | Low | Yes |
| A4 | Startup and idle app tamer | High | Medium | Yes |
| A5 | Find any file by meaning | High | Medium | Yes |

**A1. Disk Doctor: "Where did my space go?"**

- **What:** One screen that shows what is filling the disk, in plain words ("Old lecture videos: 14 GB"), with one safe button to free it.
- **How:** Your scanner (`core/fileutils.py`) already finds old files. Add grouping by folder and file type, and add sizes. The AI only writes the plain-language labels.
- **Helps:** This is the first "wow". The user sees a number in under two minutes.
- **Prototype (about 1 week):** a command that prints the top 10 space users and "X GB can be freed safely".
- **Demo:** a full disk, one command, a list, "20 GB back".
- **Proof:** WinDirStat and TreeSize are popular but show raw data with no advice.

**A2. Duplicate and junk finder**

- **What:** Finds identical files, near-identical photos, old installers and cache folders.
- **How:** File hashes (SHA-256, already in your plan) for exact copies. A "perceptual hash" for similar photos. A fixed list of known cache folders.
- **Helps:** Frees space with zero risk, because the original stays.
- **Prototype:** a script that lists duplicate groups in the sandbox folder.

**A3. Downloads auto-sorter**

- **What:** New files in Downloads get moved into tidy folders (Bills, College, Photos, Installers).
- **How:** The `watchdog` library (already in your stack) sees a new file. Rules handle the easy cases by file type. The small AI model reads the name and first lines only when rules are unsure.
- **Helps:** The mess never builds up. It is also a daily reminder that AionOS is working.

**A4. Startup and idle app tamer**

- **What:** Shows which apps slow down startup and which ones hold memory while idle. Offers to pause them.
- **How:** `psutil` (already used) reads memory and CPU for each app over time. Pausing uses the operating system's own suspend call. No AI is needed for the action; AI writes the explanation.
- **Helps:** A visible speed-up on 8 GB machines.
- **Demo:** memory before and after, on screen.

**A5. Find any file by meaning**

- **What:** "The PDF my bank sent in March" finds the file even if the name is `stmt_0324.pdf`.
- **How:** A small embedding model turns file names and the first page of text into numbers. Search compares numbers. Everything is stored in SQLite on the device.
- **Helps:** This is your restore feature, extended to every file on the laptop. It is the feature people show their friends.
- **Proof:** KORA calls the same idea a "neural file system". Windows has a similar search only on Copilot+ PCs.

### Tier B: the differentiators (months 3 to 9)

| # | Feature | Impact | Effort | 8 GB |
|---|---|---|---|---|
| B1 | Memory without screenshots | High | Medium | Yes |
| B2 | Explain my computer | High | Medium | Yes |
| B3 | Self-healing | Very high (on Linux) | High | Yes |
| B4 | Switch-from-Windows helper | Very high (on Linux) | High | Yes |
| B5 | Old-laptop mode | High | Medium | Yes |
| B6 | Speak your language | High in India | Medium | Partly |

**B1. Memory without screenshots**

- **What:** "What did I do on Tuesday?" answered from a log of app names, window titles and file names. No screen recording.
- **How:** Record which app is in front and for how long. Summarise once a day with the local model. The user can pause it, exclude apps and delete everything with one button.
- **Helps:** The benefit of Microsoft Recall without the part people hated.
- **Proof:** Recall and Rewind showed people want this. The backlash, and Rewind's shutdown after Meta bought it, showed the screenshot approach is the problem.

**B2. Explain my computer**

- **What:** "Why is my laptop slow right now?" gets a straight answer: "Chrome has 23 tabs using 2.1 GB, and Teams has been idle for 3 hours."
- **How:** Code collects the facts (memory, CPU, disk, battery health, recent changes). The AI only turns the facts into a sentence and suggests one action.
- **Helps:** The computer stops being a mystery. This is a great demo.

**B3. Self-healing**

- **What:** When Wi-Fi, sound, Bluetooth or a printer stops working, AionOS notices, reads the system logs, and offers a fix it can apply and undo.
- **How:** A library of known problems and tested fixes, matched against logs. The AI helps match and explain. It never runs commands it invented.
- **Helps:** Removes the main reason people give up on Linux.
- **Prototype:** start with the five most common problems only.

**B4. Switch-from-Windows helper**

- **What:** One tool that copies your files, browser bookmarks and passwords, Wi-Fi settings and wallpaper from Windows, and tells you what replaces each app you used.
- **How:** Runs on Windows first, makes a report ("12 of your 14 apps work on AionOS"), then copies data to a USB drive or your Drive.
- **Helps:** Removes the fear of switching. Zorin's numbers show the demand: about three quarters of its downloads came from Windows PCs.

**B5. Old-laptop mode**

- **What:** One switch that makes a 4 to 8 GB laptop feel faster.
- **How (on Linux):** compressed memory (zram), pausing background apps, lighter visual effects, and browser tabs put to sleep.
- **Helps:** A direct answer to rising RAM prices. "Don't buy a new laptop yet."
- **Demo:** the same old laptop, before and after, with a stopwatch.

**B6. Speak your language**

- **What:** Ask in Hindi, Marathi, Kannada or mixed Hinglish.
- **How:** Many small open models already handle major Indian languages to some degree. Test which ones are good enough before promising it.
- **Helps:** Almost no OS assistant works well offline in Indian languages. This is a strong India-first story.

### Tier C: real OS-level features (year 1 to 2, on Linux)

| # | Feature | Impact | Effort |
|---|---|---|---|
| C1 | System-wide undo | Very high | High |
| C2 | One command bar | High | Medium |
| C3 | Run your old apps | Very high | High |
| C4 | Skills with permissions | High | High |
| C5 | School and office edition | High (revenue) | High |

**C1. System-wide undo.** Before the AI changes anything, the system takes a snapshot. One button returns the whole computer to how it was. Modern "image-based" Linux systems can already roll back an update; AionOS would extend that idea to AI actions. This turns "the AI explains and can undo" into a guarantee that Windows cannot easily copy.

**C2. One command bar.** Press one key, type what you want ("free up 10 GB", "open my resume", "turn on hotspot"). This is how the AI becomes the centre of the OS rather than an app.

**C3. Run your old apps.** A helper that sets up Windows apps through the Wine/Proton compatibility layer, Android apps through a container, and web versions otherwise. It must say honestly when an app will not work.

**C4. Skills with permissions.** Apps can offer actions to the AI through an open standard (the Model Context Protocol). The user approves each app's permissions once, like on a phone. KORA does something similar with per-workspace permissions.

**C5. School and office edition.** One screen for an admin to set rules for 50 or 500 laptops and see their health. This is where the money is.

### Ideas to avoid for now

- **Recording the screen all day.** It breaks your privacy promise.
- **An AI that controls the mouse and clicks around by itself.** Small local models are too unreliable, and one bad click destroys trust.
- **Your own app store, browser or office suite.** Others already do these well.
- **A voice-only assistant.** People in colleges and offices will not talk to their laptop.

---

## 7. Three prototypes to build first, and the demo for each

You said demos would help you think further. These three are small, real, and can each be recorded as a 60 to 90 second video for LinkedIn.

| # | Prototype | What to build | The demo video |
|---|---|---|---|
| 1 | **"20 GB back in 2 minutes"** (A1 + your archive flow) | Scan, show the list, upload to Drive, verify, free space. This is already your Phases 2 to 4. | A full disk warning. One command. The list. The disk bar drops. End on the number. |
| 2 | **"Bring back my tax form"** (A5 + restore) | Meaning-based search over the notes saved at archive time. | Type the sentence. Two matches. Pick one. File opens. |
| 3 | **"Why is my laptop slow?"** (B2 + A4) | Collect facts with `psutil`, one AI sentence, one "Suspend" button. | Laggy laptop. Ask. Answer. Click. Memory graph drops. |

Rules for honest demos: use your real laptop, show real numbers, do not speed up the video without saying so, and say what is not built yet.

**Things you can watch or try this week** (I could not verify video links, so these are official pages and search terms):

- **KORA:** read the launch coverage (links in Sources) and look for its launch video on its official site. This is your closest competitor.
- **Zorin OS 18:** download it and run it from a USB stick for an hour. Note what feels good and what is missing.
- **Screenpipe:** see how it presents "memory" and search (screenpi.pe).
- **Microsoft Recall:** search YouTube for "Windows Recall demo" to see the feature and the criticism.
- **Omarchy:** see how one founder's short videos sold an OS (omarchy.org).
- **Universal Blue:** look at Bluefin or Bazzite to see how small teams ship a full OS.

---

## 8. Where and how to build

| Stage | When (my estimate) | What you build | Built with |
|---|---|---|---|
| **1. AionOS app for Windows** | Now to month 6 | Tier A features, archive and restore, a tray app | Python (current), SQLite, Ollama, then a small desktop window (Tauri or PySide6, as in your tech-stack doc) |
| **2. AionOS app for Linux + AionOS Preview** | Months 6 to 12 | The same app on Linux, Tier B features, and a downloadable AionOS image | An existing image-based Linux as the base, customised with the **Universal Blue image template** (free, builds automatically on GitHub) |
| **3. AionOS on laptops** | Year 2 onward | Tier C features, a hardware partner, a school or office edition | The same image, tuned for the partner's hardware |

**Why an image-based Linux as the base:**

- The whole system is one tested image, so every user has the same system. That makes self-healing (B3) and rollback (C1) realistic.
- Updates install in the background and can be rolled back if they fail.
- A solo developer can maintain it, because the base system's own team maintains everything underneath.

**The AI model:** guides for 8 GB, CPU-only laptops most often recommend models of the Phi-4-mini and Qwen 4B size. Published speed numbers vary a lot between sites, so measure on your own laptop before deciding. Design every feature so it still works, with less polish, when the model is slow or switched off.

**Keep the core in one place.** The Python core (scan, archive, restore, monitor) should not know whether it runs on Windows or Linux. Your Day 2 choice of `pathlib` already points this way.

---

## 9. How to sell and scale

**Pricing model (my recommendation): free core, paid extras.**

| Tier | Who | What they get | How others do it |
|---|---|---|---|
| **Free, open source** | Everyone | The full caretaker on one laptop | Zorin's free editions |
| **Pro, one-time payment** | Individuals | Extra storage providers, family devices, priority fixes | Zorin OS Pro is a one-time purchase |
| **Team and School** | Colleges, offices, labs | Central rules, health reports, support | Standard for business software |
| **Partner licence** | Laptop makers and refurbishers | AionOS preinstalled, with their branding | How Android and ChromeOS spread |

Do not charge for the AI itself while it runs on the user's own laptop. KORA plans a subscription for cloud AI models; "no subscription" can be part of your message.

**Channels, in order:**

1. **Students and developers through your build-in-public posts.** Free. This is how Omarchy grew.
2. **Engineering colleges.** One computer lab of 30 old PCs is a case study. Offer to revive a lab for free.
3. **Laptop refurbishers in India.** They sell old laptops with unlicensed or missing Windows. A legal, fast, modern OS adds value to every unit they sell.
4. **Budget laptop brands.** Primebook and similar companies need better software than Android on a laptop.
5. **Government and education tenders.** A long sales cycle and many rules, so this comes later. The BOSS Linux and ELCOT examples show the route exists.

**Numbers to track (targets are my suggestion):**

| When | Goal |
|---|---|
| Month 3 | Demo 1 recorded; 500 waitlist sign-ups |
| Month 6 | 100 people using the Windows app weekly; zero files lost |
| Month 12 | AionOS Preview image out; 5,000 downloads; one college lab |
| Month 24 | 25,000 weekly users; one hardware or refurbisher partner; first paying team |

**Money to start:** open-source grants, startup programmes from Indian state and central governments, and sponsorships. I have not checked any specific programme for this document, so treat this as a list of places to look.

---

## 10. Main risks

| Risk | How to reduce it |
|---|---|
| A file is lost because of a bug | Verify before delete, pending trash, dry run by default, and safety tests. This is already your rule. |
| KORA or Microsoft ships the same features | Stay on the low-cost, 8 GB, offline, open-source side. They are unlikely to follow you there. |
| The scope becomes too big for one person | Ship Tier A first. Find one co-builder before starting the Linux image. |
| The local AI gives wrong answers | AI proposes, tested code acts, and the user sees a preview. |
| People cannot run the apps they need | Be honest in the switch helper (B4). Target people whose needs are already met: browser, documents, coding, media. |
| The name "Aion" is used by other companies | Do the trademark search before any paid launch. |

---

## 11. The next 90 days

| Weeks | Do this |
|---|---|
| 1 to 4 | Finish Phases 1 and 2 of the roadmap. Add A1 (Disk Doctor) on top of the scanner. Record Demo 1 as a dry run. |
| 5 to 8 | Phases 3 and 4: file notes, Drive upload, verify, pending trash. Record the full Demo 1. Connect the website waitlist. |
| 9 to 12 | A5 and restore. Record Demo 2. Install Zorin OS on a spare machine or USB stick and write down ten things AionOS should fix. |
| Every week | One LinkedIn post with a real number or a real screen recording. |

---

## Sources

Market share

- [StatCounter: Desktop OS market share, worldwide](https://gs.statcounter.com/os-market-share/desktop/worldwide)
- [StatCounter: Desktop and console OS market share, India](https://gs.statcounter.com/os-market-share/desktop-console/india)
- [Desktop OS market share by country (third-party summary)](https://commandlinux.com/statistics/desktop-os-market-share-by-country/)

Windows 10 end of support and switching

- [TechRadar: 240 million PCs could become e-waste](https://techradar.com/computing/windows/windows-10-support-ending-could-be-an-environmental-disaster-that-puts-240-million-pcs-on-the-scrapheap)
- [PIRG: R.I.P. Windows 10](https://pirg.org/articles/r-i-p-windows-10-and-hundreds-of-millions-of-pcs-that-depended-on-it/)
- [Windows Central: Zorin OS 18 reaches 2 million downloads](https://www.windowscentral.com/microsoft/windows/zorin-os-18-has-reached-2-million-downloads-with-1m-windows-defections-fueling-one-of-linuxs-biggest-growth-stories-in-2026)
- [TechRepublic: Zorin OS hits 2 million downloads](https://www.techrepublic.com/article/news-zorin-os-2m-downloads-windows-10-support-ends/)

Reaction to AI in Windows

- [Windows Central: Microsoft's AI problem on Windows 11 is trust](https://www.windowscentral.com/microsoft/windows-11/user-reactions-show-microsofts-ai-problem-on-windows-11-isnt-technical-its-trust)
- [Slashdot: As Windows turns 40, Microsoft faces an AI backlash](https://tech.slashdot.org/story/25/11/20/1852230/as-windows-turns-40-microsoft-faces-an-ai-backlash)
- [PCWorld: Microsoft retreats on Recall, screenshots will be opt-in](https://www.pcworld.com/article/2360514/microsoft-retreats-on-recall-always-on-screenshots-will-be-opt-in.html)

Competitors

- [It's FOSS: KORA, an AI desktop OS based on Linux](https://itsfoss.com/news/kora-ai-desktop-os-unveiled/)
- [Unite.AI: KORA unveils Linux desktop with on-device AI](https://www.unite.ai/kora-unveils-linux-desktop-with-on-device-ai-for-snapdragon-pcs/)
- [Android Headlines: Cyanogen co-founder takes aim at Windows](https://www.androidheadlines.com/2026/11/cyanogen-cofounder-unveils-kora-ai-linux-os.html)
- [Wikipedia: Aluminium OS (Google's Android and ChromeOS merger)](https://en.wikipedia.org/wiki/Aluminium_OS)
- [TechCrunch: Meta acquires Limitless (formerly Rewind)](https://www.techcrunch.com/2025/12/05/meta-acquires-ai-device-startup-limitless/)
- [9to5Mac: Rewind shutting down after Meta acquisition](https://9to5mac.com/2025/12/05/rewind-limitless-meta-acquisition/)
- [Screenpipe: open-source Rewind alternative](https://screenpi.pe/resources/use-cases/open-source-rewind-alternative)
- [Omarchy: 100,000 downloads in a week](https://omarchy.org/news/2026/08/100000-downloads-in-a-week/)

India

- [IDC: India PC market hits record 15.9 million shipments in 2025](https://www.idc.com/resource-center/press-releases/india-pc-market-2025/)
- [IDC: India PC market, Q1 2026](https://www.idc.com/resource-center/blog/india-pc-market-q1-2026/)
- [Omdia: India PC market forecast for 2H 2026](https://omdia.tech.informa.com/pr/2026/sep/indias-pc-market-growth-set-to-reverse-with-22percent-decline-forecast-in-2h26)
- [Business Today: Primebook to bring Linux apps to PrimeOS](https://www.businesstoday.in/technology/news/story/primebooks-next-laptop-series-will-bring-linux-apps-to-primeos-up-to-40-performance-boost-and-more-552492-2026-09-01)
- [Primebook: JioOS vs PrimeOS](https://www.primebook.in/blog/jioos-vs-primeos-whats-the-difference)
- [Analytics India Magazine: Why Linux is good for the Indian government](https://analyticsindiamag.com/why-linux-is-good-for-the-indian-government/)

Building and business models

- [Universal Blue: image template](https://github.com/ublue-os/image-template)
- [Fedora Discussion: a simple guide to creating a custom bootc image](https://discussion.fedoraproject.org/t/fedora-atomic-a-simple-guide-to-creating-a-custom-local-bootc-image/181729)
- [Zorin: Why pay for Zorin OS](https://www.zorin.com/os/why-pay/)
- [Best local AI for low-end PCs, 8 GB RAM, CPU-only](https://www.promptquorum.com/power-local-llm/best-local-ai-app-low-end-pc)
- [AIOS: LLM Agent Operating System (research paper)](https://arxiv.org/html/2403.16971v5)

**Notes on the sources:** market-share figures change with the month and with how "unknown" devices are counted. The e-waste numbers are forecasts made before Windows 10 support ended. Download counts come from the projects themselves. The KORA and Google details come from news reports of company announcements and should be re-checked before you quote them publicly. The Copilot+ hardware requirement (16 GB RAM and an AI chip) is from Microsoft's published requirements, which I did not re-check today.
