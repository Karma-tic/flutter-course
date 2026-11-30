import { Lesson } from '../../types';

/**
 * Lessons added for the platform-first restructure. They teach the
 * ecosystem, internals and operations around Flutter rather than syntax.
 */
export const platformLessons: Lesson[] = [
  {
    id: 'fp-l1',
    moduleId: 'platform',
    title: 'Choosing a Mobile Stack: Flutter vs React Native vs Native vs Kotlin Multiplatform',
    description: 'The four realistic ways companies build mobile apps today, what each one is good at, and how to explain the choice in a meeting.',
    order: 1,
    durationMinutes: 14,
    difficulty: 'Beginner',
    prerequisites: ['m0-l1'],
    lastVerified: 'November 2026',
    goal: 'Compare Flutter, React Native, fully native (Kotlin and Swift) and Kotlin Multiplatform on how they draw UI, how much code they share, and which teams they suit, so you can recommend one for a given project.',
    simpleExplanation: `There is no single "best" way to build a mobile app. There are four common approaches, and each makes a different trade.

### 1. Fully native (Kotlin on Android, Swift on iOS)
Two separate apps, written with each platform's own tools ([Jetpack Compose](https://developer.android.com/compose) and [SwiftUI](https://developer.apple.com/xcode/swiftui/)). You get every new OS feature on day one and the most "at home" feel, but you build and maintain everything twice.

### 2. Flutter
One Dart codebase. Flutter **draws every pixel itself** with its own rendering engine, so the UI looks identical on every device and does not depend on the OS's built-in buttons and lists. You get very consistent visuals and fast development, at the cost of a slightly larger app and needing platform channels for features no package covers yet.

### 3. React Native
One JavaScript or TypeScript codebase. Instead of drawing pixels, React Native **creates real native views** (a real Android \`TextView\`, a real iOS \`UILabel\`). It is popular with teams that already know React for the web.

### 4. Kotlin Multiplatform (KMP)
Share the **business logic** (networking, database, rules) in Kotlin, and either keep native UIs or share UI with Compose Multiplatform. It suits teams that already have strong Android Kotlin developers.

### The questions that decide it
- How many developers do you have, and what do they already know?
- Do you need pixel-identical design across platforms, or a fully native look?
- How heavily do you depend on brand-new OS features (home-screen widgets, watch apps, AR)?
- Do you also need web or desktop from the same code?`,
    analogy: `Think of four ways to open restaurants in two cities:
- **Native:** two separate kitchens with two chefs. Perfect local taste, double the cost.
- **Flutter:** one central kitchen that ships identical meals in its own packaging. Same taste everywhere.
- **React Native:** one recipe book, but each city's kitchen cooks it with local equipment.
- **KMP:** one shared prep kitchen for sauces and ingredients, with each city plating the dish its own way.`,
    codeSnippet: `# How each stack starts a new project from the terminal

# Flutter (Dart)
flutter create my_app

# React Native (TypeScript), using the Expo framework
npx create-expo-app@latest my_app

# Native Android: create the project in Android Studio (Jetpack Compose template)
# Native iOS: create the project in Xcode (SwiftUI template, needs a Mac)

# Kotlin Multiplatform: use the KMP wizard at kmp.jetbrains.com
# or the Kotlin Multiplatform plugin in Android Studio`,
    codeLanguage: 'bash',
    walkthroughSteps: [
      { step: 1, title: 'Same goal, different starting points', description: 'Every stack can build a production app. The difference is in team skills, UI approach and how much code is shared.' },
      { step: 2, title: 'iOS always needs a Mac', description: 'Whatever stack you choose, building and signing the iOS app requires macOS and Xcode, either on your own machine or on a cloud CI runner.' },
    ],
    commonMistakes: [
      { mistake: 'Choosing a stack because it is "the fastest" in a benchmark video.', fix: 'Choose based on team skills, design needs and long-term maintenance.', why: 'For most business apps all four stacks are fast enough; hiring and maintenance costs matter far more.' },
      { mistake: 'Assuming cross-platform means zero platform-specific work.', fix: 'Budget time for permissions, store setup, push notifications and native SDKs on each OS.', why: 'Every stack still runs on top of Android and iOS, and their rules apply to you.' },
    ],
    examAlerts: ['Interview question: "Why would a company choose Flutter over React Native?" Talk about rendering (Flutter draws its own pixels), consistency across devices, one codebase for mobile, web and desktop, and team skills.'],
    quiz: [
      { id: 'fp-l1-q1', question: 'How does Flutter draw its UI compared with React Native?', options: ['Both use the OS native buttons and lists', 'Flutter draws every pixel with its own engine; React Native creates real native views', 'React Native draws pixels; Flutter uses native views', 'Both render inside a hidden web browser'], correctIndex: 1, explanation: 'Flutter renders with its own engine (Impeller), while React Native maps components to real native views.' },
      { id: 'fp-l1-q2', question: 'What does Kotlin Multiplatform mainly share across platforms?', options: ['Only images and fonts', 'Business logic such as networking and data, with UI shared optionally', 'Nothing, it is Android only', 'Only the app icon'], correctIndex: 1, explanation: 'KMP shares Kotlin logic; UI can stay native or be shared with Compose Multiplatform.' },
      { id: 'fp-l1-q3', question: 'Which requirement applies to every stack when shipping to the App Store?', options: ['A Windows PC', 'A Mac with Xcode (local or in CI) to build and sign the iOS app', 'A Google Play account', 'A Firebase project'], correctIndex: 1, explanation: 'iOS builds must be produced and signed with Xcode on macOS.' },
    ],
    lens: {
      underTheHood: `The real technical difference is **who draws the screen**. Native apps and React Native ask the operating system to create its own UI components. Flutter asks the OS only for a blank surface and a stream of touch events, then paints everything itself through its engine. That is why a Flutter button looks the same on a 2018 Android phone and a new iPhone, and why Flutter has to re-implement things like text selection and scrolling physics itself.`,
      atWork: `This choice usually happens once, at the start of a product, in a meeting with a tech lead and a product manager. Service companies and agencies often pick Flutter to deliver Android and iOS with one team. Large consumer apps with separate Android and iOS teams often stay native. Being able to explain the trade-offs clearly is a common interview question.`,
      useWhen: ['You need Android and iOS (and maybe web or desktop) with one small team', 'Your brand needs a custom, identical design on every device', 'You want fast iteration with hot reload'],
      avoidWhen: ['The app is mostly OS-level features like home-screen widgets, watch apps or deep system integration', 'You already have strong separate Android and iOS teams and a large native codebase', 'App download size is extremely constrained'],
      platformTask: {
        title: 'Spot the stack in apps you use',
        steps: ['Pick five apps on your phone.', 'Find out which stack each one uses: search the app name plus "built with Flutter" or "React Native", check flutter.dev/showcase, or use an app-inspection tool from the Play Store.', 'For one Flutter app and one native app, compare how scrolling, text selection and the back gesture feel.'],
        expected: 'A short table of five apps and their stacks, plus one or two differences you could actually feel. Most people discover that well-built apps in every stack feel similar, which is the point of this lesson.',
      },
      scenario: { id: 'fp-l1-scenario', question: 'A startup has two developers who know only JavaScript and React, and needs an Android and iOS app in three months. Which stack is the most natural first recommendation?', options: ['Fully native Kotlin and Swift', 'React Native, because it matches their existing skills', 'Kotlin Multiplatform', 'Writing a custom rendering engine'], correctIndex: 1, explanation: 'Team skills dominate. Flutter is also a valid choice, but React Native lets this team reuse what they already know.' },
    },
  },
  {
    id: 'fp-l2',
    moduleId: 'platform',
    title: 'Who Uses Flutter and the Job Market: Roles, Teams and What Companies Expect',
    description: 'Where Flutter is used in industry, the kinds of roles that exist, how mobile teams are organised, and the skills hiring managers check beyond code.',
    order: 2,
    durationMinutes: 12,
    difficulty: 'Beginner',
    prerequisites: ['m0-l1'],
    lastVerified: 'November 2026',
    goal: 'Understand the industries, team structures and job roles around Flutter, and the platform knowledge employers expect from a junior Flutter developer.',
    simpleExplanation: `### Where Flutter is used
Flutter is used by product companies (Google Pay, BMW's My BMW app, eBay Motors, Nubank), by startups that need Android and iOS quickly, and heavily by **service companies and agencies** that build apps for clients. It also appears in embedded screens such as car infotainment and kiosks. Google keeps an official list at [flutter.dev/showcase](https://flutter.dev/showcase).

### Common roles
- **Flutter Developer / Mobile Developer:** builds features and screens.
- **Mobile Engineer (cross-platform):** also owns builds, releases and native integrations.
- **Full-stack with Flutter:** Flutter app plus a backend such as Firebase or a Node, .NET or Python API.

### How a mobile team usually works
A typical team has a product manager, a designer (often working in Figma), mobile developers, a backend developer and someone responsible for QA. Work is planned in sprints, code goes through pull requests and review, and every release passes through internal testing before the stores.

### What employers check beyond code
- Can you set up a project, read errors and fix build problems?
- Do you understand state management, APIs and app architecture choices?
- Can you build, sign and publish a release?
- Do you know the Android and iOS rules that affect apps (permissions, background limits, store policies)?
- Can you show a real project on GitHub or in a store?`,
    analogy: `Knowing Dart syntax is like knowing how to drive. Getting hired as a Flutter developer is like getting hired as a delivery driver: you also need to know the roads (the platform), the traffic rules (store and OS policies), vehicle maintenance (builds and upgrades) and how to work with dispatch (the team).`,
    codeSnippet: `# The kind of commands a junior Flutter developer runs in a normal week
git pull                      # get teammates' latest work
flutter pub get               # install packages after pubspec.yaml changes
flutter analyze               # catch problems before review
flutter test                  # run the test suite
flutter build appbundle       # produce a release build for Google Play`,
    codeLanguage: 'bash',
    walkthroughSteps: [
      { step: 1, title: 'Daily loop', description: 'Pull, build, change, analyze, test, open a pull request. The platform tools are part of the job every day.' },
    ],
    commonMistakes: [
      { mistake: 'Only listing tutorials on a CV.', fix: 'Ship one small real app to a store or publish a polished project on GitHub with a clear README and screenshots.', why: 'Hiring managers trust evidence that you can take an app all the way to release.' },
      { mistake: 'Ignoring the backend and release side.', fix: 'Learn the basics of one backend (for example Firebase) and the full release process.', why: 'Small teams expect mobile developers to handle more than screens.' },
    ],
    examAlerts: [],
    quiz: [
      { id: 'fp-l2-q1', question: 'Which type of company commonly uses Flutter to deliver Android and iOS apps for many clients?', options: ['Only chip manufacturers', 'Service companies and agencies', 'Only game studios', 'Only banks'], correctIndex: 1, explanation: 'Agencies benefit from building both platforms with one team.' },
      { id: 'fp-l2-q2', question: 'Which of these is platform knowledge an employer expects beyond writing widgets?', options: ['Memorising every widget name', 'Building, signing and publishing a release build', 'Knowing CSS grid', 'Writing assembly code'], correctIndex: 1, explanation: 'Release, permissions and store rules are part of the job.' },
    ],
    lens: {
      underTheHood: `A Flutter developer's job sits on several layers at once: the **Dart and Flutter framework** (screens and logic), the **build systems** underneath (Gradle on Android, Xcode with CocoaPods or Swift Package Manager on iOS), the **backend** the app talks to, and the **stores** that distribute it. Most "stuck for a day" problems at work come from the lower layers, which is why this course spends so much time on them.`,
      atWork: `In interviews, expect questions like "How would you structure this app?", "Which state management would you choose and why?", "How do you handle a slow API?" and "Walk me through publishing a release." In your first months on a team you will spend a surprising amount of time on build errors, package upgrades and reviewing pull requests.`,
      useWhen: ['You want a mobile role at a service company, agency or startup', 'You enjoy owning the whole app from design to store release', 'You want skills that also transfer to web and desktop'],
      avoidWhen: ['You only want to work on deep OS-level features, where native Android or iOS roles fit better', 'You expect never to touch build tools, backends or store consoles'],
      platformTask: {
        title: 'Read real job posts like a hiring manager',
        steps: ['Open three current Flutter job posts on Naukri, LinkedIn or Wellfound.', 'Copy every requirement into one list and mark each one as "framework", "platform/tooling", "backend" or "soft skill".', 'Circle the requirements that appear in all three posts.'],
        expected: 'You will see that platform and tooling items (Git, CI/CD, store publishing, REST APIs, Firebase, state management) appear as often as framework items. The circled requirements are your study priorities.',
      },
      scenario: { id: 'fp-l2-scenario', question: 'An interviewer says: "Our app crashes only in the release build from the Play Store, not in debug." What is this question mostly testing?', options: ['Your knowledge of Dart syntax', 'Your understanding of the build and release pipeline, such as code shrinking, signing and release-mode differences', 'Your design skills', 'Your typing speed'], correctIndex: 1, explanation: 'Release-only bugs usually come from build configuration (R8 shrinking, missing permissions, AOT differences), which is platform knowledge.' },
    },
  },
  {
    id: 'fp-l3',
    moduleId: 'platform',
    title: "Flutter's Architecture: Framework, Engine, Embedder and How a Frame Is Drawn",
    description: 'The three layers that make up every Flutter app, what each one is written in, and the journey from a setState call to pixels on the screen.',
    order: 1,
    durationMinutes: 16,
    difficulty: 'Intermediate',
    prerequisites: ['m0-l1'],
    lastVerified: 'November 2026',
    goal: 'Describe the framework, engine and embedder layers, explain what Impeller does, and trace how a frame is built, laid out, painted and shown on screen.',
    simpleExplanation: `Every Flutter app is a stack of three layers. The official overview is the [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview).

### 1. The Framework (written in Dart)
Everything you import from \`package:flutter\`: widgets, Material and Cupertino components, animation, gestures, and the rendering and painting libraries. You can read all of its source code from your IDE.

### 2. The Engine (mostly C++)
The engine runs your Dart code, lays out text, and turns drawing commands into GPU work. Its renderer is **Impeller**, the default on iOS and on most modern Android devices. Impeller prepares its shaders ahead of time, which removes the first-run stutter ("shader jank") older Flutter versions suffered from.

### 3. The Embedder (platform-specific)
A small host program written in each platform's own language (Kotlin or Java on Android, Swift or Objective-C on iOS, C++ on Windows and Linux). It creates the window or surface, forwards touch and keyboard events, manages the app lifecycle, and runs the event loop. Your \`MainActivity\` on Android is part of this layer.

### How one frame is drawn
1. Something changes (a tap calls \`setState\`, an animation ticks, data arrives).
2. **Build:** Flutter rebuilds the affected widgets.
3. **Layout:** render objects measure themselves (constraints go down, sizes go up).
4. **Paint:** render objects record drawing commands into layers.
5. **Rasterize:** the engine turns those layers into GPU commands on a separate raster thread.
6. The new frame appears, ideally within about 16 ms (60 Hz screens) or 8 ms (120 Hz screens).`,
    analogy: `Think of a theatre:
- **Framework:** the script and the director, deciding what happens on stage.
- **Engine:** the lighting and stage crew who actually make it visible.
- **Embedder:** the theatre building itself, with doors (input), electricity (the OS) and opening hours (lifecycle).`,
    codeSnippet: `// Android embedder: the whole "native app" is often just this file.
// android/app/src/main/kotlin/com/example/my_app/MainActivity.kt
package com.example.my_app

import io.flutter.embedding.android.FlutterActivity

class MainActivity : FlutterActivity()
// FlutterActivity creates a surface, starts the engine,
// runs your Dart main(), and forwards touches and lifecycle events.`,
    codeLanguage: 'kotlin',
    walkthroughSteps: [
      { step: 1, title: 'FlutterActivity is the embedder', description: 'On Android, one Activity hosts the whole Flutter UI. Your screens are not separate Activities.' },
      { step: 2, title: 'The engine starts here', description: 'The activity loads the engine, which runs your Dart main() and renders into the surface the activity provides.' },
    ],
    commonMistakes: [
      { mistake: 'Thinking each Flutter screen is a separate Android Activity.', fix: 'Remember that Flutter navigation happens inside one Activity, managed by the Navigator.', why: 'The embedder hosts a single Flutter view; routes are Flutter objects, not OS screens.' },
      { mistake: 'Blaming "Flutter is slow" for jank caused by heavy work in build().', fix: 'Profile first. Most jank comes from expensive work on the UI thread, not from the engine.', why: 'The engine can only draw what the framework hands it in time.' },
    ],
    examAlerts: ['Interview question: "Explain Flutter\'s layered architecture." Answer with framework (Dart), engine (C++, Impeller, Dart runtime, text layout) and embedder (platform host, events, lifecycle).'],
    quiz: [
      { id: 'fp-l3-q1', question: 'Which layer is written mostly in C++ and turns drawing commands into GPU work?', options: ['The framework', 'The engine', 'The embedder', 'pubspec.yaml'], correctIndex: 1, explanation: 'The engine hosts the renderer (Impeller), the Dart runtime and text layout.' },
      { id: 'fp-l3-q2', question: 'What is the order of the main frame phases?', options: ['Paint, build, layout', 'Build, layout, paint, then rasterize', 'Layout, rasterize, build', 'Rasterize, paint, build'], correctIndex: 1, explanation: 'Widgets are built, render objects lay out, then paint, then the engine rasterizes.' },
      { id: 'fp-l3-q3', question: 'What problem did Impeller mainly solve?', options: ['Large APK size', 'First-run shader compilation jank', 'Slow Gradle builds', 'Missing Dart packages'], correctIndex: 1, explanation: 'Impeller prepares shaders ahead of time instead of compiling them during animation.' },
    ],
    lens: {
      underTheHood: `Flutter runs on several threads. The **UI thread** runs your Dart code: build, layout and recording paint commands. The **raster thread** turns the recorded layer tree into GPU commands. The **platform thread** is the OS main thread, where the embedder lives and most plugins run. If your Dart code takes too long on the UI thread, the raster thread has nothing new to draw and frames are dropped. DevTools shows the UI and raster threads as separate bars for exactly this reason.`,
      atWork: `You meet these layers when something breaks: a Gradle error is the Android embedder's build, a crash in native code points at the engine or a plugin, and a slow screen is usually the UI thread. Senior developers read stack traces and DevTools timelines by first asking "which layer is this?".`,
      useWhen: ['Explaining why Flutter looks identical on every device', 'Diagnosing whether a problem is in your Dart code, a plugin, or the native build', 'Answering architecture questions in interviews'],
      avoidWhen: ['You need a control to look and behave exactly like the OS\'s own native control in every OS version; Flutter re-implements controls instead of using the OS ones'],
      platformTask: {
        title: 'Find the three layers in a real project',
        steps: ['Run `flutter create layers_demo` and open the folder.', 'Framework layer: open `lib/main.dart`, Ctrl+click (Cmd+click on Mac) on `MaterialApp` and notice you land in Flutter\'s own Dart source.', 'Embedder layer: open `android/app/src/main/kotlin/.../MainActivity.kt` and `ios/Runner/AppDelegate.swift`.', 'Run the app with `flutter run --profile`, open DevTools, and find the UI and Raster rows in the Performance view.'],
        expected: 'You can point at framework code (Dart inside the Flutter SDK), the embedder (a tiny Kotlin file and a tiny Swift file) and see UI and raster work as separate timelines. The engine ships as a prebuilt binary, which is why you never edit it.',
      },
      scenario: { id: 'fp-l3-scenario', question: 'DevTools shows the UI thread at 40 ms per frame while the raster thread is at 4 ms. Where is the problem most likely?', options: ['The GPU is too slow', 'Your Dart code (build, layout or logic) is doing too much work per frame', 'The Android embedder', 'The network'], correctIndex: 1, explanation: 'A slow UI thread means the Dart side is the bottleneck; the raster thread is fast.' },
    },
  },
  {
    id: 'fp-l4',
    moduleId: 'platform',
    title: 'How Dart Runs: JIT in Debug, AOT in Release, the Event Loop and Isolates',
    description: 'Why debug builds are slow but support hot reload, why release builds are fast, how Dart handles async work on one thread, and when to use isolates.',
    order: 2,
    durationMinutes: 15,
    difficulty: 'Intermediate',
    prerequisites: ['fp-l3'],
    lastVerified: 'November 2026',
    goal: 'Explain the difference between debug, profile and release modes, describe how the event loop runs async code, and know when heavy work belongs in an isolate.',
    simpleExplanation: `### Two ways to compile Dart
- **JIT (just-in-time), in debug mode:** your code runs on the Dart VM and is compiled while it runs. This is what makes **hot reload** possible, but it is slower and includes extra checks.
- **AOT (ahead-of-time), in release mode:** your Dart code is compiled to native ARM or x64 machine code before it ships. It starts fast and runs fast, but there is no hot reload.
- **Profile mode** is AOT-compiled like release but keeps enough tooling to measure performance. Judge performance in profile or release mode, never in debug.
- On the **web**, Dart compiles to JavaScript or to WebAssembly instead.

### One thread, many tasks: the event loop
Each Dart isolate runs your code on **one thread**. Futures and \`async/await\` do not create threads; they schedule work on an **event loop**. While one function awaits a network response, the loop handles other events such as taps and frames. That is why \`await http.get(...)\` does not freeze the UI.

### When you really need parallel work: isolates
CPU-heavy work (parsing a 20 MB JSON file, image processing, encryption) still blocks the event loop. For that, Dart uses **isolates**: separate workers with their **own memory** that communicate only by passing messages. \`Isolate.run()\` (or Flutter's \`compute()\`) runs one function in a new isolate and returns the result. See the official [concurrency guide](https://dart.dev/language/concurrency).`,
    analogy: `The event loop is a single, very organised waiter. He takes your order, and while the kitchen cooks (await), he serves other tables instead of standing still. But if you ask him to personally peel 500 potatoes, every table waits. An isolate is hiring a second waiter with his own tray; they cannot share a tray, they can only hand each other plates.`,
    codeSnippet: `import 'dart:convert';
import 'dart:isolate';

// Heavy, CPU-bound parsing moved off the UI isolate.
Future<List<dynamic>> parseLargeJson(String rawJson) {
  return Isolate.run(() => jsonDecode(rawJson) as List<dynamic>);
}

// Waiting on the network does NOT need an isolate: await already
// frees the event loop while the response is in flight.`,
    codeLanguage: 'dart',
    walkthroughSteps: [
      { step: 1, title: 'Isolate.run', description: 'Spawns a short-lived isolate, runs the function there, sends the result back and shuts the isolate down.' },
      { step: 2, title: 'No shared memory', description: 'The input is copied to the new isolate and the result copied back, which is why isolates cannot corrupt each other\'s state.' },
    ],
    commonMistakes: [
      { mistake: 'Measuring performance in debug mode and concluding the app is slow.', fix: 'Use `flutter run --profile` or a release build for any performance judgement.', why: 'Debug mode uses JIT and extra assertions; it can be many times slower than release.' },
      { mistake: 'Spawning an isolate for every network call.', fix: 'Use plain async/await for I/O; use isolates only for CPU-heavy work.', why: 'Waiting on the network does not block the event loop, and isolates have a startup and copying cost.' },
    ],
    examAlerts: ['Interview question: "Is Dart single-threaded?" Each isolate runs on a single thread with an event loop; true parallelism uses multiple isolates that communicate by messages.'],
    quiz: [
      { id: 'fp-l4-q1', question: 'Which build mode supports hot reload?', options: ['Release (AOT)', 'Debug (JIT)', 'Profile', 'None'], correctIndex: 1, explanation: 'Hot reload needs the JIT-compiled Dart VM used in debug mode.' },
      { id: 'fp-l4-q2', question: 'Why does `await http.get(...)` not freeze the UI?', options: ['It runs in a new isolate automatically', 'The event loop handles other events while waiting for the response', 'Flutter pauses rendering', 'It uses the GPU'], correctIndex: 1, explanation: 'Awaiting I/O yields control back to the event loop.' },
      { id: 'fp-l4-q3', question: 'What is true about isolates?', options: ['They share all variables', 'Each has its own memory and they communicate by messages', 'They only work on the web', 'They replace async/await'], correctIndex: 1, explanation: 'Isolates do not share mutable memory.' },
    ],
    lens: {
      underTheHood: `A release APK contains your Dart code as AOT-compiled machine code in \`libapp.so\`, next to the engine in \`libflutter.so\`. A debug build instead ships Dart kernel files that the VM compiles at runtime, which is why debug APKs are much larger and slower. The event loop has two queues: the **microtask queue** (drained first, used when futures complete) and the **event queue** (I/O, timers, taps, frame callbacks).`,
      atWork: `Teams always test performance and release-only bugs on profile or release builds. Typical isolate uses at work: parsing big API responses, building PDFs, compressing images before upload, or running a local search index. Background work that must survive the app closing is a different problem, handled with WorkManager or a foreground service (Part 9).`,
      useWhen: ['Explaining why debug and release builds behave differently', 'Moving heavy parsing or image work off the UI thread', 'Reasoning about why a screen freezes'],
      avoidWhen: ['Using isolates for simple network calls or small JSON payloads', 'Expecting an isolate to keep running after the OS kills the app'],
      platformTask: {
        title: 'Compare debug and release builds',
        steps: ['In any Flutter project run `flutter build apk --debug` and then `flutter build apk --release`.', 'Compare the file sizes in `build/app/outputs/flutter-apk/`.', 'Copy the release APK, rename the copy to `.zip`, open it, and look inside `lib/arm64-v8a/` for `libflutter.so` (the engine) and `libapp.so` (your AOT-compiled Dart code).'],
        expected: 'The debug APK is several times larger. The release APK contains the engine and your app as native libraries, which shows that release Dart code really is compiled ahead of time to machine code.',
      },
      scenario: { id: 'fp-l4-scenario', question: 'A screen freezes for two seconds while it decodes a 15 MB JSON file that has already been downloaded. What is the right fix?', options: ['Wrap the decode in another async function', 'Move the decode into Isolate.run() or compute()', 'Switch to debug mode', 'Add a longer HTTP timeout'], correctIndex: 1, explanation: 'Decoding is CPU-bound and blocks the event loop; an isolate runs it in parallel.' },
    },
  },
  {
    id: 'fp-l5',
    moduleId: 'platform',
    title: 'Versions, Channels and Upgrades: Keeping a Flutter Project Healthy',
    description: 'How Flutter and Dart are released, what stable and beta channels mean, how to upgrade safely, and how teams pin SDK and package versions.',
    order: 6,
    durationMinutes: 13,
    difficulty: 'Intermediate',
    prerequisites: ['m0-l2', 'm1-l6'],
    lastVerified: 'November 2026',
    goal: 'Understand Flutter release channels and versioning, read pubspec version constraints, and follow a safe upgrade routine for the SDK, packages and the Android and iOS build tools.',
    simpleExplanation: `### Channels
Flutter ships on **channels**. \`stable\` is what you should use for real apps; \`beta\` previews the next stable release; \`main\` is the bleeding edge. Stable releases arrive a few times a year, with bug-fix "hotfix" releases in between. Check yours with \`flutter --version\`.

### Each Flutter version bundles a Dart version
Upgrading Flutter also upgrades Dart. The \`environment: sdk:\` line in \`pubspec.yaml\` says which Dart versions your project accepts.

### Package versions
Packages from [pub.dev](https://pub.dev) use semantic versioning: **MAJOR.MINOR.PATCH**. A caret constraint like \`dio: ^5.4.0\` means "5.4.0 or newer, but below 6.0.0". \`pubspec.lock\` records the exact versions actually installed, and app projects should commit it so every developer and CI build uses the same ones.

### A safe upgrade routine
1. Read the [release notes and breaking changes](https://docs.flutter.dev/release/breaking-changes).
2. Upgrade on a separate Git branch: \`flutter upgrade\`.
3. Run \`dart fix --apply\` to apply automatic migrations.
4. Run \`flutter pub outdated\`, then upgrade packages.
5. Run \`flutter analyze\`, the tests, and build both Android and iOS.

Android and iOS have their own moving parts too: the Gradle and Android Gradle Plugin versions, \`compileSdk\` and \`targetSdk\`, Xcode, and CocoaPods or Swift Package Manager. Store rules force some of these upgrades every year.`,
    analogy: `Your project is a car with parts from different makers. The Flutter SDK is the engine, packages are the spare parts, and Gradle and Xcode are the garage tools. \`pubspec.lock\` is the receipt listing the exact part numbers. Upgrading is a service appointment: do it regularly, one step at a time, and take a test drive afterwards.`,
    codeSnippet: `# pubspec.yaml
environment:
  sdk: ^3.5.0          # Dart versions this project accepts

dependencies:
  flutter:
    sdk: flutter
  dio: ^5.4.0          # >= 5.4.0 and < 6.0.0
  provider: ^6.1.2

# Terminal: a safe upgrade on a branch
#   git switch -c chore/flutter-upgrade
#   flutter upgrade
#   dart fix --apply
#   flutter pub outdated
#   flutter pub upgrade --major-versions   (only after reading changelogs)
#   flutter analyze && flutter test`,
    codeLanguage: 'yaml',
    walkthroughSteps: [
      { step: 1, title: 'Caret constraints', description: '^5.4.0 accepts compatible updates but blocks the next major version, which may contain breaking changes.' },
      { step: 2, title: 'Branch first', description: 'Doing upgrades on a branch keeps main releasable if something breaks.' },
    ],
    commonMistakes: [
      { mistake: 'Running `flutter upgrade` the day before a release.', fix: 'Upgrade early in a sprint, on a branch, with time to fix fallout.', why: 'Upgrades can change Gradle, Kotlin or package requirements in ways that break the build.' },
      { mistake: 'Not committing pubspec.lock in an app project.', fix: 'Commit pubspec.lock for apps so builds are reproducible.', why: 'Without it, two developers can get different package versions from the same pubspec.' },
    ],
    examAlerts: [],
    quiz: [
      { id: 'fp-l5-q1', question: 'Which channel should a production app use?', options: ['main', 'beta', 'stable', 'Any of them'], correctIndex: 2, explanation: 'Stable is tested and supported for production.' },
      { id: 'fp-l5-q2', question: 'What does `dio: ^5.4.0` allow?', options: ['Exactly 5.4.0 only', '5.4.0 up to, but not including, 6.0.0', 'Any version', 'Only 6.x'], correctIndex: 1, explanation: 'The caret allows compatible minor and patch updates within the same major version.' },
      { id: 'fp-l5-q3', question: 'What is pubspec.lock for?', options: ['Locking the screen', 'Recording the exact package versions installed', 'Storing passwords', 'Listing assets'], correctIndex: 1, explanation: 'It makes builds reproducible.' },
    ],
    lens: {
      underTheHood: `When you run \`flutter pub get\`, the pub version solver reads every constraint in your pubspec and in every package's pubspec, finds one set of versions that satisfies all of them, downloads them into a shared cache (\`~/.pub-cache\`), and writes the result to \`pubspec.lock\`. A "version solving failed" error means two packages want incompatible versions of a shared dependency.`,
      atWork: `Most teams pin the Flutter version for everyone, either in the README and CI file or with a tool such as [FVM](https://fvm.app), so the whole team builds with the same SDK. Dependabot or Renovate bots open pull requests for package updates. A yearly chore is raising \`targetSdk\` to meet Google Play's target API level requirement.`,
      useWhen: ['Starting work on an existing project (match its Flutter version first)', 'Planning a regular upgrade every release cycle', 'Debugging "version solving failed" or Gradle version errors'],
      avoidWhen: ['Switching to the beta or main channel for a production app', 'Upgrading every package to its newest major version at once without reading changelogs'],
      platformTask: {
        title: 'Audit a project\'s versions',
        steps: ['Run `flutter --version` and note the Flutter version, Dart version and channel.', 'In a project, run `flutter pub outdated` and read the Current, Upgradable, Resolvable and Latest columns.', 'Open `android/app/build.gradle` (or `build.gradle.kts`) and note `compileSdk`, `minSdk` and `targetSdk`.', 'Open `pubspec.lock` and find the exact installed version of one package listed in pubspec.yaml.'],
        expected: 'A short note listing the SDK version and channel, how many packages are behind, the Android SDK levels, and the difference between the constraint in pubspec.yaml and the exact version in pubspec.lock.',
      },
      scenario: { id: 'fp-l5-scenario', question: 'A new teammate cloned the repo and gets build errors you do not see, though you both ran flutter pub get. What should you check first?', options: ['Their keyboard layout', 'Whether you are both on the same Flutter version and whether pubspec.lock is committed', 'Their screen size', 'Their Wi-Fi password'], correctIndex: 1, explanation: 'Different SDK versions or an uncommitted lock file are the usual causes of "works on my machine".' },
    },
  },
  {
    id: 'fp-l6',
    moduleId: 'platform',
    title: 'Choosing a Backend: Firebase, Supabase or Your Own API',
    description: 'The common backend options for Flutter apps, what each one handles for you, how usage-based pricing works, and the questions that decide the choice.',
    order: 4,
    durationMinutes: 15,
    difficulty: 'Intermediate',
    prerequisites: ['m6-l2', 'm6-l3'],
    lastVerified: 'November 2026',
    goal: 'Compare Backend-as-a-Service options with building your own API, understand how usage-based pricing works, and choose a backend for a given app.',
    simpleExplanation: `Almost every real app needs a backend: user accounts, a database, file storage, push notifications and some server logic. There are two broad routes.

### Route 1: Backend-as-a-Service (BaaS)
- **[Firebase](https://firebase.google.com)** (Google): Authentication, Cloud Firestore (a NoSQL document database), Storage, Cloud Messaging for push, Crashlytics, Remote Config and Cloud Functions, with first-party FlutterFire packages. It has a free **Spark** plan and a pay-as-you-go **Blaze** plan billed by reads, writes, storage and bandwidth.
- **[Supabase](https://supabase.com)**: an open-source alternative built on **PostgreSQL** (a relational SQL database), with auth, storage, realtime and edge functions, and an official Flutter package. It has a free tier with limits and paid plans.
- **Appwrite** and **PocketBase** are self-hostable options in the same family.

### Route 2: Your own API
A backend written in Node.js, .NET, Java, Go or Python, exposing REST or GraphQL endpoints, with its own database (PostgreSQL, MySQL, SQL Server, MongoDB), hosted on a cloud provider or a VPS. Your Flutter app talks to it with \`http\` or \`dio\`.

### The questions that decide it
- Does the company already have a backend team or an existing API?
- Is the data relational (orders, invoices, inventory) or document-shaped (chat messages, user profiles)?
- What happens to the bill if usage grows 100 times?
- Are there data-residency or compliance rules (for example keeping data in India)?
- How painful would it be to move away later (vendor lock-in)?

Free-tier limits and prices change often, so always check the provider's current pricing page.`,
    analogy: `BaaS is renting a fully furnished flat: you move in today, but the landlord's rules apply and the rent grows with use. Your own API is building your own house: more work up front and full control, and you pay for construction and maintenance yourself.`,
    codeSnippet: `// The same "load products" call against two different backends.

// 1. Firebase Cloud Firestore (NoSQL documents)
final snapshot = await FirebaseFirestore.instance
    .collection('products')
    .where('inStock', isEqualTo: true)
    .get();

// 2. Your own REST API (any server language, any database)
final response = await dio.get(
  'https://api.example.com/v1/products',
  queryParameters: {'inStock': true},
);`,
    codeLanguage: 'dart',
    walkthroughSteps: [
      { step: 1, title: 'BaaS call', description: 'The query runs directly against Google\'s managed database; security rules on the server decide who can read what.' },
      { step: 2, title: 'Own API call', description: 'Your server receives the request, checks the user, queries its database and returns JSON. You control every step.' },
    ],
    commonMistakes: [
      { mistake: 'Leaving Firestore or Supabase security rules open "for now".', fix: 'Write and test security rules (Firestore rules, Supabase row-level security) before launch.', why: 'With BaaS, the client talks to the database directly, so the rules are your main protection.' },
      { mistake: 'Ignoring how pricing scales.', fix: 'Estimate reads, writes and storage per user per day, then multiply by expected users.', why: 'Usage-based bills grow quickly with chatty screens that re-read data on every rebuild.' },
    ],
    examAlerts: [],
    quiz: [
      { id: 'fp-l6-q1', question: 'Which database does Supabase use?', options: ['MongoDB', 'PostgreSQL', 'Firestore', 'SQLite only'], correctIndex: 1, explanation: 'Supabase is built on PostgreSQL.' },
      { id: 'fp-l6-q2', question: 'With a BaaS like Firestore, what mainly protects data from other users?', options: ['Hiding the API key', 'Server-side security rules', 'Obfuscating the APK', 'Using HTTPS only'], correctIndex: 1, explanation: 'Security rules on the server are what enforce access.' },
    ],
    lens: {
      underTheHood: `With Firebase or Supabase, your app holds a public project key and talks to the provider's servers directly; **authentication tokens plus server-side rules** decide what each user can do. With your own API, the app only ever talks to your server, which holds the real database credentials. That difference shapes your whole security model.`,
      atWork: `Startups and MVPs often begin on Firebase or Supabase to move fast, then add Cloud Functions or a small custom API for logic that must not run on the client (payments, coupon validation). Enterprises and banks usually already have their own APIs, and the Flutter team consumes them.`,
      useWhen: ['Firebase or Supabase: an MVP, a small team without backend developers, realtime features like chat', 'Your own API: complex business rules, an existing backend team, strict compliance, or relational data at scale'],
      avoidWhen: ['BaaS: business-critical logic like pricing that a modified client could bypass, unless you move it into server functions', 'Own API: a solo developer with a three-week deadline and no backend experience'],
      platformTask: {
        title: 'Price a backend for a real app idea',
        steps: ['Pick an app idea, for example a college canteen ordering app with 2,000 daily users.', 'Estimate, per user per day: logins, documents read, documents written and images uploaded.', 'Open the current Firebase and Supabase pricing pages and check whether that usage fits in the free tier.', 'Write one paragraph recommending a backend, including what happens at 20,000 daily users.'],
        expected: 'A rough monthly estimate for each option and a recommendation you can defend. The goal is not an exact number but the habit of thinking about usage, limits and growth before choosing.',
      },
      scenario: { id: 'fp-l6-scenario', question: 'An e-commerce app applies discount codes in the Flutter client and writes the final price straight to Firestore. What is the risk?', options: ['None, Firestore is secure', 'A modified app could write any price, so the discount logic should run on a server (for example a Cloud Function)', 'The app will be too slow', 'Firestore cannot store prices'], correctIndex: 1, explanation: 'Never trust the client for business-critical calculations.' },
    },
  },
  {
    id: 'fp-l7',
    moduleId: 'platform',
    title: 'iOS, Web and Desktop: What Changes on Each Target',
    description: 'What is different when the same Flutter code runs on iOS, in a browser, or on Windows, macOS and Linux, and what each target needs to build and ship.',
    order: 9,
    durationMinutes: 15,
    difficulty: 'Intermediate',
    prerequisites: ['fp-l3', 'm7-l3'],
    lastVerified: 'November 2026',
    goal: 'Know the tooling, permissions model, distribution route and main limitations of each Flutter target beyond Android.',
    simpleExplanation: `One codebase does not mean one platform. Each target has its own host, rules and build tools.

### iOS
- Needs **macOS and Xcode** to build and sign. Native settings live in \`ios/Runner/Info.plist\`; every permission needs a usage-description string (for example \`NSCameraUsageDescription\`) or the app is rejected.
- Distribution goes through **App Store Connect**, with **TestFlight** for beta testers and Apple's review for every release. An Apple Developer Program membership is required.
- Background work is much more restricted than on Android.

### Web
- Flutter web renders with **CanvasKit** (or **skwasm** when built for WebAssembly), drawing into a canvas rather than creating normal HTML elements.
- Best for app-like tools, dashboards and internal admin panels. Less suited to content websites that must load instantly and rank in search engines.
- Watch the initial download size, browser differences, and CORS rules when calling APIs.

### Desktop (Windows, macOS, Linux)
- Each needs its own host toolchain: Visual Studio on Windows, Xcode on macOS, and GTK development tools on Linux. You usually build each desktop app on that operating system.
- Design for mouse hover, keyboard shortcuts, resizable windows and menus.
- Distribution: installers such as MSIX on Windows, signed and notarised apps on macOS, and packages such as Snap or Flatpak on Linux.

### Checking where you are running
\`kIsWeb\` and \`defaultTargetPlatform\` let code adapt, and every package on pub.dev lists the platforms it supports.`,
    analogy: `Your Flutter app is a touring band. The songs (your Dart code) stay the same, but every venue (iOS, web, Windows) has its own stage, sound system, safety rules and ticket office. You still need a local crew at each venue.`,
    codeSnippet: `import 'package:flutter/foundation.dart';

String describeTarget() {
  if (kIsWeb) return 'Running in a browser';
  switch (defaultTargetPlatform) {
    case TargetPlatform.android:
      return 'Android';
    case TargetPlatform.iOS:
      return 'iOS';
    case TargetPlatform.windows:
    case TargetPlatform.macOS:
    case TargetPlatform.linux:
      return 'Desktop';
    default:
      return 'Other';
  }
}

// Build commands per target:
//   flutter build ipa        (on macOS)
//   flutter build web --wasm
//   flutter build windows    (on Windows)`,
    codeLanguage: 'dart',
    dartPadCode: `import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: TargetInfo()));

class TargetInfo extends StatelessWidget {
  const TargetInfo({super.key});

  @override
  Widget build(BuildContext context) {
    final label = kIsWeb ? 'Web (this is DartPad)' : defaultTargetPlatform.name;
    return Scaffold(
      body: Center(
        child: Text('Running on: $label', style: const TextStyle(fontSize: 22)),
      ),
    );
  }
}`,
    dartPadType: 'flutter',
    walkthroughSteps: [
      { step: 1, title: 'Check kIsWeb first', description: 'On the web, defaultTargetPlatform reflects the browser\'s operating system, so check kIsWeb before it.' },
      { step: 2, title: 'Per-target builds', description: 'Each target produces a different artifact and needs its own toolchain.' },
    ],
    commonMistakes: [
      { mistake: 'Adding a package without checking its supported platforms.', fix: 'Look at the platform badges on the package\'s pub.dev page before adding it.', why: 'Many plugins support only Android and iOS, so a web or desktop build fails.' },
      { mistake: 'Forgetting iOS permission strings in Info.plist.', fix: 'Add a clear usage-description string for every permission you request.', why: 'iOS terminates the app when it requests a permission without one, and App Review rejects missing or vague strings.' },
    ],
    examAlerts: [],
    quiz: [
      { id: 'fp-l7-q1', question: 'What do you need to build and sign an iOS app?', options: ['A Windows PC with Visual Studio', 'macOS with Xcode', 'Only the Flutter SDK', 'An Android emulator'], correctIndex: 1, explanation: 'iOS builds require Apple\'s toolchain on macOS.' },
      { id: 'fp-l7-q2', question: 'Which kind of project suits Flutter web best?', options: ['A blog that must rank highly in search engines', 'An internal dashboard or app-like tool', 'A static landing page', 'An email template'], correctIndex: 1, explanation: 'Flutter web shines for app-like experiences; content sites suit HTML-first frameworks better.' },
    ],
    lens: {
      underTheHood: `The framework and your Dart code are shared, but each target has a different **embedder** and a different compiler output: native ARM code for iOS and Android, native x64 or ARM code for desktop, and JavaScript or WebAssembly for the web. Plugins have a separate native implementation per platform (Kotlin, Swift, C++, JavaScript), which is why a plugin can work on Android but not on Windows.`,
      atWork: `Most companies ship Flutter to Android and iOS first. Web is often added for an admin panel or a companion tool, and desktop for internal tools such as point-of-sale or kiosk software. Teams use cloud CI services with macOS runners (GitHub Actions, Codemagic, Bitrise) when developers do not own Macs.`,
      useWhen: ['You need the same tool on phones and desktops, for example an inventory app for shop staff and managers', 'An internal web dashboard can reuse the mobile app\'s logic and widgets'],
      avoidWhen: ['A public marketing or content website where first-load speed and SEO matter most', 'A desktop app that needs deep OS integration with no Flutter plugin available'],
      platformTask: {
        title: 'Check what your project can run on',
        steps: ['Run `flutter devices` and `flutter config --list` to see which targets are enabled on your machine.', 'Run `flutter build web` and open the output folder `build/web`; note the size of the main files.', 'Open `ios/Runner/Info.plist` and find where permission descriptions would go.', 'Pick three packages from your pubspec.yaml and check their platform badges on pub.dev.'],
        expected: 'A list of targets your machine can build, the size of a web build, and which of your packages would block a web or desktop version.',
      },
      scenario: { id: 'fp-l7-scenario', question: 'A team wants to publish their Flutter app on iOS, but nobody owns a Mac. What is a realistic option?', options: ['Build the iOS app on Windows with Visual Studio', 'Use a cloud CI service with macOS runners to build and sign the app', 'Upload the Android APK to the App Store', 'Use Flutter web instead and call it iOS'], correctIndex: 1, explanation: 'Cloud macOS runners (Codemagic, GitHub Actions, Bitrise) can build and sign iOS apps.' },
    },
  },
  {
    id: 'fp-l8',
    moduleId: 'platform',
    title: 'After Launch: Crash Reporting, Analytics, Updates and Store Policies',
    description: 'What happens after an app is live: finding crashes you cannot reproduce, measuring usage responsibly, shipping updates, staged rollouts and staying within store rules.',
    order: 4,
    durationMinutes: 15,
    difficulty: 'Intermediate',
    prerequisites: ['m9-l3'],
    lastVerified: 'November 2026',
    goal: 'Set up the production feedback loop for a Flutter app and understand the store processes and policies that affect every release.',
    simpleExplanation: `Publishing is the start, not the end. Real users have thousands of different devices, networks and OS versions.

### Crash reporting
Tools such as **Firebase Crashlytics** or **Sentry** capture crashes and errors from real devices, with the stack trace, device model and OS version. In Flutter you forward both framework errors and uncaught async errors to them. Release builds can be obfuscated, so you also upload **symbol files** to keep stack traces readable.

### Analytics and privacy
Analytics (Firebase Analytics, or self-hosted tools) show which screens people use and where they drop off. Collect only what you need, explain it in your privacy policy, and fill in the store privacy forms honestly: Google Play's **Data safety** section and Apple's **privacy labels**. In India, the DPDP Act also applies to personal data.

### Shipping updates
- **Version numbers:** \`version: 1.4.0+27\` in pubspec.yaml means version name 1.4.0 and build number 27. Every upload needs a higher build number.
- **Testing tracks:** Google Play internal, closed and open testing tracks; Apple TestFlight.
- **Staged rollouts:** release to 5% or 10% of users first, watch crash rates, then increase.
- **Forcing updates:** Google Play's in-app updates API, or a "minimum supported version" check against your backend.
- **Remote Config and feature flags** let you switch features on or off without a new release.

### Store policies that bite
Google Play's target API level deadlines, permission justifications (especially location, SMS and background work), account deletion requirements and content rules. Breaking them can get an update rejected or an app removed.`,
    analogy: `Launching an app is like opening a shop. Crash reports are the complaints book, analytics are the footfall counter, a staged rollout is a soft opening for a few customers, and store policies are the trade licence: ignore them and the shop can be shut.`,
    codeSnippet: `import 'dart:ui';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_crashlytics/firebase_crashlytics.dart';
import 'package:flutter/material.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();

  // Errors thrown inside the Flutter framework (build, layout, paint)
  FlutterError.onError = FirebaseCrashlytics.instance.recordFlutterFatalError;

  // Uncaught async errors outside the framework
  PlatformDispatcher.instance.onError = (error, stack) {
    FirebaseCrashlytics.instance.recordError(error, stack, fatal: true);
    return true;
  };

  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) => const MaterialApp(home: Placeholder());
}`,
    codeLanguage: 'dart',
    walkthroughSteps: [
      { step: 1, title: 'Two error hooks', description: 'FlutterError.onError catches framework errors; PlatformDispatcher.onError catches errors from async code that nothing awaited.' },
      { step: 2, title: 'Initialise first', description: 'Firebase must be initialised before Crashlytics can record anything.' },
    ],
    commonMistakes: [
      { mistake: 'Releasing to 100% of users at once.', fix: 'Use staged rollouts and watch the crash-free rate before expanding.', why: 'A bug that only hits one popular phone model can affect a huge number of users within hours.' },
      { mistake: 'Obfuscating the build without keeping symbols.', fix: 'Keep the files produced by `--split-debug-info` and upload them to your crash tool.', why: 'Without symbols, obfuscated stack traces are unreadable.' },
    ],
    examAlerts: [],
    quiz: [
      { id: 'fp-l8-q1', question: 'What does `version: 1.4.0+27` mean?', options: ['Version 27 of Flutter', 'Version name 1.4.0 and build number 27', 'Dart 1.4', 'API level 27'], correctIndex: 1, explanation: 'The part after + is the build number, which must increase with each upload.' },
      { id: 'fp-l8-q2', question: 'Why use a staged rollout?', options: ['To make the APK smaller', 'To limit the damage of a bad release by releasing to a small percentage first', 'To skip store review', 'To avoid writing tests'], correctIndex: 1, explanation: 'You can halt the rollout if crash rates rise.' },
    ],
    lens: {
      underTheHood: `Crash tools install handlers in both the Dart layer and the native layer, so they see Dart exceptions and native crashes (for example inside a plugin). Native crash reports are usually saved on the device and uploaded on the next launch, which is why some crashes appear in the dashboard only after the user opens the app again. Staged rollouts are handled entirely by the store, which serves the new version to a random percentage of users.`,
      atWork: `Release owners watch a dashboard for the first hours after every rollout: crash-free users, ANR rate (app not responding) and new store reviews. Google Play's Android vitals can reduce an app's visibility if crash or ANR rates stay high. Product managers use analytics funnels to decide what to build next.`,
      useWhen: ['Any app with real users, from the very first release', 'You need to switch a feature off quickly without waiting for store review'],
      avoidWhen: ['Collecting personal data in analytics "just in case"; collect only what you can justify in your privacy policy and store forms'],
      platformTask: {
        title: 'Write a release plan',
        steps: ['Read Google Play Console help on "Prepare and roll out a release" and the "Data safety" section.', 'For one app idea, list every piece of user data it would collect and why.', 'Write the pubspec.yaml version line for your first and second releases.', 'Choose staged-rollout percentages and the crash-free rate that would make you halt the rollout.'],
        expected: 'A one-page release plan: the data you collect and why, version numbers, testing track, rollout percentages and a stop condition. Release owners write a plan like this before every launch.',
      },
      scenario: { id: 'fp-l8-scenario', question: 'Two hours into a 10% staged rollout, the crash-free rate falls from 99.6% to 96%. What should you do first?', options: ['Increase the rollout to 100% to get more data', 'Halt the rollout and investigate the new crashes', 'Delete the app from the store', 'Ignore it until the weekend'], correctIndex: 1, explanation: 'Halting limits the damage while you find the cause.' },
    },
  },
];
