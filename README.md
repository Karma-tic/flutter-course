# Karmatix Flutter Course: Understand Flutter as a Platform

A free, self-paced course about **Flutter as a platform**, hosted on GitHub Pages. It teaches what Flutter is, how it works under the hood, the tools and ecosystem around it, the Android and iOS platforms underneath it, and how real teams build, release and run apps. No programming background is assumed. Placement-exam and coding-round preparation is available as an optional track.

🔗 **Live Website:** [https://karma-tic.github.io/flutter-course/](https://karma-tic.github.io/flutter-course/)  
📦 **Repository:** [https://github.com/Karma-tic/flutter-course](https://github.com/Karma-tic/flutter-course)

---

## 🌟 How Each Lesson Is Built

Every core lesson follows the same structure:

1. **Goal**, **simple explanation** and a **real-world analogy**
2. **How it works under the hood**: what the framework, engine, Dart runtime or OS is actually doing
3. **Where you meet this at work**: how teams use it and the problems it causes in real projects
4. **When to use it, when not to**: trade-offs, not just instructions
5. **What it looks like in code**: shown as an illustration, with a DartPad sandbox where useful
6. **Common traps and fixes**
7. **Try it on the platform**: a hands-on task on the real tools (flutter doctor, DevTools, Gradle, adb, the Play Console, pub.dev) with a "what you should see" check
8. **Optional coding drill**, collapsed by default
9. **Quiz**, including a scenario question about a real-world situation
10. **Exam and interview angle**, collapsed and optional

## 📚 Course Structure

Lesson data lives in `src/data/curriculum/`. The display order is defined in `structure.ts`; lessons keep their original ids so saved progress keeps working.

| Part | Title | Focus |
|---|---|---|
| **1** | Meet the Platform | What Flutter is, Flutter vs React Native vs native vs KMP, roles and the job market |
| **2** | How Flutter Works Under the Hood | Framework, engine and embedder, Impeller, JIT vs AOT, isolates, the three trees, profiling |
| **3** | The Toolchain and Daily Workflow | flutter doctor, project anatomy, hot reload, DevTools, Git, pub.dev, channels and upgrades |
| **4** | Just Enough Dart to Read Flutter Code | Null safety, control flow, collections, classes, async |
| **5** | The UI System | Layout constraints, theming, responsive design, animation, accessibility, i18n, flavors |
| **6** | Input, Forms and Lists | The OS keyboard and autofill, validation, feedback, lazy lists, slivers, pagination |
| **7** | Navigation, State and App Architecture | Navigator and go_router, deep links, Provider, Riverpod, BLoC, clean architecture |
| **8** | Data, Backends and the Cloud | Local and secure storage, REST, Firebase, choosing a backend and pricing |
| **9** | Flutter on Android, iOS and Beyond | Lifecycle, intents, Gradle and permissions, platform channels, background limits, iOS, web, desktop |
| **10** | Quality, Release and Life After Launch | Testing, signing, store publishing, CI/CD, crash reporting, analytics, staged rollouts |
| **11** | Real-World Projects | Offline storage, third-party APIs, Firebase and payments, native receivers and services |
| **Optional** | Exam and Interview Track | Validation recipes, Kotlin + XML primer, Student Details exam app, discount logic |

The optional track also includes the **Exam Prep Hub** (5 timed mock tests, 100 questions), the **Practice Lab** (Dart drills) and the **CRUD Lab**. The certificate only requires the main course.

## 🧰 Other Features

- **Ecosystem pages:** curated packages, developer tools and official resources
- **Zero backend, 100% privacy:** progress, quiz scores, notes and checklists are stored in the browser's `localStorage`, with JSON export and import
- **Client-side search:** `Cmd+K` / `Ctrl+K` across lessons, glossary terms and exam questions
- **30/60/90-day study planner** based on your daily hours
- **Honest certifications guide** explaining which Flutter certificates carry weight

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) with custom Flutter palette (`#02569B`, `#0175C2`, `#54C5F8`)
- **Routing:** [React Router 7](https://reactrouter.com/) using `HashRouter` (ensures deep page reloads never trigger 404 errors on GitHub Pages)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** GitHub Pages via automated GitHub Actions workflow (`.github/workflows/deploy.yml`)

---

## 🚀 Local Development Setup

Ensure you have [Node.js](https://nodejs.org/) (version 18+ or 20+) installed:

```bash
# 1. Clone the repository
git clone https://github.com/Karma-tic/flutter-course.git
cd flutter-course

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open `http://localhost:5173/flutter-course/` in your browser.

---

## 📦 Building for Production

```bash
# Compile TypeScript and bundle with Vite
npm run build

# Preview the production build locally
npm run preview
```

The output files will be generated in `/dist`.

---

## 📝 Adding New Lessons via Markdown (/content)

You can easily author new lessons by dropping `.md` or `.mdx` files into the `/content/` directory.

### Example Frontmatter:
```markdown
---
id: "m4-l6"
moduleId: "m4"
title: "Custom Slivers and Collapsible AppBars"
description: "Learn how to build floating, pinned, and expandable headers in Flutter."
order: 6
duration: 15
difficulty: "Intermediate"
prerequisites: ["m4-l1", "m4-l2"]
lastVerified: "November 2026"
examAlerts:
  - "Understand the difference between SliverAppBar pinned vs floating properties."
---

# Goal of this lesson
...
```

See `/content/README.md` for full schema specifications.

---

## 🔒 Privacy & LocalStorage Data

This application requires **no account creation and has zero backend servers**. All user state is stored locally inside your browser:

- Completed lesson IDs
- Quiz scores (auto-marks complete when passed at 70%+)
- Bookmarks & personal study notes
- Last visited lesson
- Custom exam topic checklist
- Mock test scores
- Study planner daily hours

To export your progress as a backup JSON file or transfer it to another browser, click **Export JSON** in the footer. To restore, click **Import JSON**.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

*Flutter and the related logo are trademarks of Google LLC. This course is an independent educational resource and is not affiliated with or endorsed by Google LLC.*
