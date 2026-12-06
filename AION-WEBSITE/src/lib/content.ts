/**
 * All page copy lives here, so text can change without touching components.
 * Facts come from the product docs (docs/00-PRD.md, 06-roadmap) and day logs.
 * Rule: no invented users, reviews or stats. Example data is labelled as such.
 */

export type Status = "done" | "in-progress" | "next" | "planned" | "later";

export const statusLabel: Record<Status, string> = {
  done: "Done",
  "in-progress": "In progress",
  next: "Next",
  planned: "Planned",
  later: "Later",
};

export const problems = [
  {
    title: "Storage full, again",
    body: "The 256 GB drive fills up, and you spend a Sunday deleting things you might still need.",
  },
  {
    title: "Slow for no clear reason",
    body: "Apps you stopped using an hour ago are still holding memory in the background.",
  },
  {
    title: "“Where did I save that?”",
    body: "You know the file exists. You don't remember its name, its folder or even the year.",
  },
] as const;

export const features = [
  {
    id: "F1",
    icon: "gauge",
    title: "Resource manager",
    body: "Tracks RAM, CPU and storage for every app, learns when you use what, and suspends apps you've left idle.",
    status: "in-progress" as Status,
  },
  {
    id: "F2",
    icon: "archive",
    title: "Smart cold storage",
    body: "Files you haven't opened in 3 months move to a folder in your own Google Drive. Space is freed only after each upload is verified.",
    status: "in-progress" as Status,
  },
  {
    id: "F3",
    icon: "message",
    title: "Ask for any file",
    body: "Describe it the way you remember it. AionOS searches by meaning, using the short note you gave when the file was archived.",
    quote: "Bring back my tax form",
    status: "planned" as Status,
  },
  {
    id: "F4",
    icon: "calendar",
    title: "Activity memory",
    body: "A private log of which apps you used and for how long, with daily and weekly summaries written by the local AI.",
    quote: "What did I do on Tuesday?",
    status: "planned" as Status,
  },
  {
    id: "F5",
    icon: "sparkles",
    title: "Assistant",
    body: "Ask about your computer in plain words and get a straight answer about what's happening.",
    quote: "Why is my laptop slow right now?",
    status: "planned" as Status,
  },
  {
    id: "F6",
    icon: "undo",
    title: "Undo for everything",
    body: "Every action is logged with the reason it happened. If you don't like it, one step puts things back.",
    status: "planned" as Status,
  },
] as const;

export const archiveSteps = [
  { icon: "scan", title: "Scan", body: "Finds files you haven't opened in 90 days, only in the folders you allow. Read-only." },
  { icon: "pencil", title: "Ask", body: "“What is this file about?” A few words now make the file easy to find later." },
  { icon: "upload", title: "Upload and verify", body: "Copies the file to your Drive and compares SHA-256 checksums of both copies." },
  { icon: "drive", title: "Free space", body: "The local copy waits in a pending trash first. Only then is the space freed." },
] as const;

export const restoreSteps = [
  { title: "Ask in plain words", body: "“The PDF from my bank last March.”" },
  { title: "Confirm the match", body: "AionOS shows its best guesses. You pick the right one." },
  { title: "It's back", body: "Downloaded to its old folder and checked against the original checksum." },
] as const;

export const privacyPoints = [
  {
    icon: "cpu",
    title: "The AI runs on your device",
    body: "A small open model runs locally through Ollama. No cloud AI and no account with us. It works offline.",
  },
  {
    icon: "shield",
    title: "No delete without a verified backup",
    body: "Upload, checksum, pending trash, then delete. Dry run is the default, so the first run changes nothing.",
  },
  {
    icon: "sliders",
    title: "You set the rules",
    body: "Choose the folders, the age limit and the schedule. AionOS never touches anything outside them.",
  },
  {
    icon: "code",
    title: "Open source, MIT license",
    body: "Every line is on GitHub. Drive access uses the drive.file scope, so AionOS can only see files it created.",
  },
] as const;

export const roadmap: { phase: string; title: string; body: string; status: Status }[] = [
  { phase: "Foundation", title: "Repo, docs and CI", body: "Product spec, architecture, automated lint and tests on every push.", status: "done" },
  { phase: "Phase 1", title: "System monitor", body: "Reads total RAM, CPU and disk today. Per-app tracking is next.", status: "in-progress" },
  { phase: "Phase 2", title: "Old-file scanner", body: "The engine that finds files untouched for 90 days is built and tested. Read-only.", status: "in-progress" },
  { phase: "Phase 3", title: "File notes and local database", body: "SQLite records for every file, with the AI-written description.", status: "next" },
  { phase: "Phase 4", title: "Google Drive archive", body: "Upload, checksum verify and the pending trash.", status: "planned" },
  { phase: "Phase 5", title: "Plain-language restore", body: "Semantic search over your file notes. The first build you can try.", status: "planned" },
  { phase: "Phase 6", title: "Activity memory", body: "App usage log and daily summaries.", status: "planned" },
  { phase: "Phase 7", title: "Desktop app", body: "A tray icon and a simple window.", status: "planned" },
  { phase: "Phase 8", title: "Smart optimizer", body: "Learns your patterns and suspends idle apps.", status: "planned" },
  { phase: "Phase 9", title: "AionOS for Linux", body: "A full Linux-based operating system with AionOS at its centre.", status: "later" },
];

export const buildLog = [
  { day: "Day 1", text: "Repo set up. First line of code reads the laptop's RAM." },
  { day: "Day 2", text: "Product docs, lint, tests and a CI pipeline on every push." },
  { day: "Day 3", text: "Scanner engine finds files untouched for 90 days. 3 tests passing." },
  { day: "Day 4", text: "System monitor reads RAM, CPU and disk. 8 tests passing." },
  { day: "Next", text: "Per-app RAM: the top 10 apps eating memory.", muted: true },
] as const;

export const faqs = [
  {
    q: "Is AionOS a real operating system?",
    a: "Not yet. Today AionOS is an AI layer that runs on top of Windows and takes care of it for you. A full Linux-based AionOS is the last phase of the roadmap.",
  },
  {
    q: "Does my data leave my computer?",
    a: "The AI model, your file notes and your activity log all stay on your device. The only thing that leaves is a file you've allowed AionOS to archive, and it goes to your own Google Drive, not to us.",
  },
  {
    q: "Will it delete my files?",
    a: "Never without a verified backup. Each file is uploaded, its checksum is compared, and the local copy sits in a pending trash before any space is freed. Dry run is the default, and every action can be undone.",
  },
  {
    q: "Which computers will it run on?",
    a: "Windows first, then Linux. It's designed for a normal laptop with 8 GB of RAM, so it uses small local AI models.",
  },
  {
    q: "Is it free?",
    a: "The code is open source under the MIT license, so you can read it, run it and change it.",
  },
  {
    q: "When can I try it?",
    a: "There's no release date yet. The first build you can try will be archive and restore (Phase 5). Join the waitlist and you'll get one email when it's ready.",
  },
] as const;
