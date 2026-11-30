import { PlatformLens } from '../../../types';

/** Lens for Parts 7 and 8: navigation, state, architecture and data. */
export const architectureLens: Record<string, PlatformLens> = {
  'm4-l4': {
    underTheHood: `The \`Navigator\` keeps a **stack of routes** inside one Flutter view. \`push\` adds a route and returns a Future that completes when that route is popped, which is how a screen can "return" data. The system back button and the iOS back swipe are delivered by the embedder to Flutter, which pops the top route. On Android, newer versions use **predictive back**, which apps opt into.`,
    atWork: `Simple apps and many older codebases use Navigator 1.0 with \`push\` and \`pop\`. You will see it in dialogs, pickers and small flows even in apps that use a router package for main navigation. Reviewers check that results passed back are handled when the user goes back without choosing.`,
    useWhen: ['Simple linear flows and dialogs', 'Returning a value from a picker or edit screen'],
    avoidWhen: ['Apps that need deep links, web URLs or complex nested navigation (use a router such as go_router)', 'Passing large mutable objects between screens instead of IDs'],
    platformTask: {
      title: 'Watch the route stack',
      steps: ['Build three screens and push them in order.', 'Open DevTools → Inspector and look for the Navigator and its route entries (Overlay entries).', 'Press the Android back button and the in-app back arrow and confirm both pop the top route.'],
      expected: 'You see the routes stacked inside one Navigator and understand that back actions from the OS and from your app go to the same stack.',
    },
    scenario: { id: 'm4-l4-scenario', question: 'A user opens an order confirmation link from an SMS. The app opens on the home screen instead of the order page. What capability is missing?', options: ['A bigger stack', 'Deep link handling that maps the URL to a route (typically with a router package and Android App Links / iOS Universal Links)', 'More pushes', 'A dialog'], correctIndex: 1, explanation: 'Opening a specific screen from outside the app requires deep linking configured in both the router and the native projects.' },
  },
  'm4-l5': {
    underTheHood: `\`go_router\` is built on Flutter's Router API (Navigator 2.0): the app's navigation state is derived from a **URL-like location**. That makes deep links, web URLs, redirects (for example to the login page when signed out) and nested navigators with persistent bottom tabs (\`StatefulShellRoute\`) work from one route table.`,
    atWork: `Most new production Flutter apps use a router package. Deep links from notifications, emails and marketing campaigns are a product requirement, and they also need native configuration: Android App Links in the manifest plus an \`assetlinks.json\` file on your website, and iOS Universal Links with an \`apple-app-site-association\` file.`,
    useWhen: ['Apps with deep links, web support or auth-based redirects', 'Bottom navigation where each tab keeps its own history'],
    avoidWhen: ['A tiny app with two screens, where Navigator 1.0 is simpler', 'Mixing many navigation approaches in one app without a clear rule'],
    platformTask: {
      title: 'Open a screen from outside the app',
      steps: ['Set up a go_router app with a route `/product/:id`.', 'Add an intent filter for a custom scheme or https link in AndroidManifest.xml (following the go_router deep linking guide).', 'From a terminal, run `adb shell am start -a android.intent.action.VIEW -d "yourscheme://app/product/42"`.'],
      expected: 'The app opens directly on product 42, proving that the OS, the embedder and the router are connected end to end.',
    },
    scenario: { id: 'm4-l5-scenario', question: 'Marketing wants every product to have a link that opens the app if installed or the website if not. Which combination is needed?', options: ['Only a Dart route', 'Router routes in Flutter plus Android App Links and iOS Universal Links verified with files hosted on the website', 'A QR code library', 'Push notifications'], correctIndex: 1, explanation: 'Verified links need both app-side routing and domain verification files.' },
  },
  'm5-l1': {
    underTheHood: `Flutter UI is a function of state: \`UI = f(state)\`. **Ephemeral state** lives in one widget (is this tile expanded?) and fits in a \`State\` object. **App state** is shared across screens or must survive navigation (the signed-in user, the cart, settings) and needs to live above the screens that use it, which is what state-management solutions organise.`,
    atWork: `"Which state management do you use?" is one of the most common Flutter interview and code-review topics. The honest answer at most companies is: \`setState\` for local UI state, plus one chosen solution (Provider, Riverpod or BLoC) for app state, applied consistently across the codebase.`,
    useWhen: ['setState for state that only one widget cares about', 'A shared state solution for anything two or more screens read or change'],
    avoidWhen: ['Passing callbacks and data down five levels of widgets by hand', 'Putting every tiny UI toggle into global app state'],
    platformTask: {
      title: 'Classify the state in a real app',
      steps: ['Open a shopping app on your phone and list ten pieces of information it shows or remembers.', 'Mark each as ephemeral (one widget) or app state (shared or long-lived).', 'For each app-state item, note which screens read it and which screens change it.'],
      expected: 'A table that shows why some state must live above individual screens. This exercise is how teams decide what goes into their state layer.',
    },
    scenario: { id: 'm5-l1-scenario', question: 'The cart badge on the home screen does not update after adding an item on the product screen. What is the root problem?', options: ['The badge widget is too small', 'The cart is app state but is stored in one screen\'s local state, so other screens never hear about changes', 'Flutter cannot show badges', 'The API is slow'], correctIndex: 1, explanation: 'Shared state must live above the screens that use it.' },
  },
  'm5-l2': {
    underTheHood: `\`InheritedWidget\` is the platform primitive underneath most state-management packages: it makes data available to every descendant, and \`context.dependOnInheritedWidgetOfExactType\` registers the reading widget to rebuild when the data changes. \`Theme.of\`, \`MediaQuery.of\` and \`Navigator.of\` all work this way. \`ValueNotifier\` and \`ChangeNotifier\` are simple observable objects that listeners can subscribe to.`,
    atWork: `You rarely write InheritedWidget by hand at work, but knowing it explains why \`context\` matters, why "of(context)" calls fail above the provider, and why some widgets rebuild unexpectedly. ValueNotifier with ValueListenableBuilder is common for small, local reactive values.`,
    useWhen: ['ValueNotifier for a single reactive value shared by a few widgets', 'Understanding InheritedWidget to debug any provider-based solution'],
    avoidWhen: ['Hand-rolling a full app-state system on InheritedWidget when a maintained package exists', 'Calling Something.of(context) from a context above where it is provided'],
    platformTask: {
      title: 'Find InheritedWidgets in the framework',
      steps: ['Ctrl/Cmd+click `Theme.of` in your IDE and follow it to the InheritedWidget it reads.', 'Do the same for `MediaQuery.of`.', 'In the Widget Inspector, find `_InheritedTheme` or `MediaQuery` in the tree of a running app.'],
      expected: 'You see that theme, screen size and navigation are delivered through the same mechanism that state-management packages build on.',
    },
    scenario: { id: 'm5-l2-scenario', question: 'Calling `Provider.of<Cart>(context)` throws "Could not find the correct Provider". What is the most common cause?', options: ['The Cart class is empty', 'The context used is above (or outside) the widget that provides Cart in the tree', 'Provider only works on Android', 'The app is in release mode'], correctIndex: 1, explanation: 'Lookups only search upward from the given context.' },
  },
  'm5-l3': {
    underTheHood: `Provider is a convenience layer over InheritedWidget. A \`ChangeNotifierProvider\` creates an object, disposes it when removed, and rebuilds listening widgets when the object calls \`notifyListeners()\`. \`context.watch\` subscribes to changes, \`context.read\` reads once without subscribing, and \`Selector\` or \`context.select\` rebuilds only when a specific part changes.`,
    atWork: `Provider is common in existing codebases and is recommended in Flutter's own documentation for simple app state. Typical review comments: use \`read\` in callbacks and \`watch\` in build, keep notifiers focused, and avoid one giant notifier for the whole app.`,
    useWhen: ['Small to medium apps with straightforward shared state', 'Teams that want a simple, well-documented approach'],
    avoidWhen: ['Calling context.watch inside onPressed callbacks', 'One AppState notifier that holds everything and rebuilds every screen on any change'],
    platformTask: {
      title: 'Measure unnecessary rebuilds',
      steps: ['Build a screen with a cart total and a product list both reading a CartNotifier via `context.watch`.', 'Enable "Track widget rebuilds" and add an item.', 'Change the product list to use `context.select` on only the data it needs and compare rebuild counts.'],
      expected: 'Fewer rebuilds after narrowing what each widget listens to, which is the main performance lever in Provider apps.',
    },
    scenario: { id: 'm5-l3-scenario', question: 'Every screen in an app rebuilds whenever a single setting changes. What is the likely design problem?', options: ['Too many const widgets', 'One large ChangeNotifier holds all app state and every screen watches it', 'Too few screens', 'Hot reload is enabled'], correctIndex: 1, explanation: 'Split state into focused notifiers and listen selectively.' },
  },
  'm5-l4': {
    underTheHood: `**Riverpod** moves state out of the widget tree into providers held by a \`ProviderContainer\`, so state can be read without a BuildContext, overridden in tests, and automatically disposed when unused. **BLoC/Cubit** models state as a stream: events or method calls go in, new immutable states come out, and widgets rebuild from the stream. Both make state changes explicit and testable without the UI.`,
    atWork: `Larger teams and enterprises often choose BLoC for its strict structure and predictable state transitions; many newer projects pick Riverpod for its flexibility and testability. The choice is usually fixed per project, and you are expected to follow the existing pattern rather than introduce another.`,
    useWhen: ['Riverpod: apps that want compile-safe dependency injection and easy testing', 'BLoC: large teams that want strict, event-driven structure and clear state transitions'],
    avoidWhen: ['Adding a second state-management library to a project that already has one', 'Using BLoC for a two-screen app where it adds ceremony without benefit'],
    platformTask: {
      title: 'Compare two codebases\' structure',
      steps: ['Open the official examples on GitHub: the `riverpod` repository\'s examples folder and the `bloc` repository\'s examples folder.', 'In one example from each, find where state is defined, where it changes, and where the UI reads it.', 'Note which files you would touch to add a "favourite" feature in each.'],
      expected: 'A side-by-side note of how each approach organises files and data flow, which is what you need to join a team that uses either.',
    },
    scenario: { id: 'm5-l4-scenario', question: 'You join a team whose app uses BLoC everywhere. You prefer Riverpod. What should you do for your first feature?', options: ['Rewrite the app in Riverpod', 'Follow the existing BLoC pattern, and raise any concerns in a team discussion', 'Use setState everywhere', 'Mix both in the same feature'], correctIndex: 1, explanation: 'Consistency within a codebase matters more than personal preference.' },
  },
  'm5-l5': {
    underTheHood: `All state-management options end up doing the same three things: **store** state somewhere outside the widgets that display it, **notify** interested widgets when it changes, and **scope** its lifetime (when it is created and disposed). They differ in how much structure they enforce, how they handle dependencies, and how easy they are to test.`,
    atWork: `Tech leads write down the choice in an architecture decision record or the project README. GetX is often avoided in professional codebases because it mixes navigation, state and dependency injection with global access, which makes large apps harder to test and reason about. Interviewers value a reasoned choice over naming the "best" package.`,
    useWhen: ['A decision matrix based on team size, app complexity and testing needs', 'Writing the decision down so new teammates know the rule'],
    avoidWhen: ['Choosing based on social media popularity', 'Changing the state-management approach mid-project without a migration plan'],
    platformTask: {
      title: 'Write an architecture decision record',
      steps: ['Pick an app idea and describe its size, team and main features in three lines.', 'List two candidate state-management options with two pros and two cons each.', 'Write the decision and one sentence on what would make you revisit it.'],
      expected: 'A half-page decision record, the same document a tech lead would add to a repository.',
    },
    scenario: { id: 'm5-l5-scenario', question: 'In an interview, you are asked "Which state management is best?". What is the strongest answer?', options: ['Always GetX', '"It depends on team size, app complexity and testing needs" followed by a concrete recommendation for a given case and why', 'setState is always enough', 'Whatever is newest'], correctIndex: 1, explanation: 'Interviewers look for reasoning about trade-offs.' },
  },
  'm6-l4': {
    underTheHood: `Clean architecture separates an app into layers: **presentation** (widgets and state), **domain** (business rules and models), and **data** (repositories that talk to APIs and databases). Dependencies point inwards, so business rules do not import Flutter or HTTP code. A service locator such as \`get_it\` or Riverpod providers supplies each layer with its dependencies, which lets tests swap a real API for a fake one.`,
    atWork: `Larger apps are organised by feature folders, each with its own data, domain and presentation layers. When the backend changes from REST to GraphQL, or from Firebase to your own API, only the data layer changes. This is a frequent topic in senior interviews and design reviews.`,
    useWhen: ['Apps with several developers and a life of years, not months', 'Code that must be unit-tested without a device or a network'],
    avoidWhen: ['A small prototype, where many layers slow you down', 'Creating layers with no logic that only forward calls'],
    platformTask: {
      title: 'Draw your app\'s dependency graph',
      steps: ['Take any app you have built and list its files.', 'Label each file as presentation, domain or data.', 'Draw arrows for imports and circle any arrow that points from domain to Flutter or HTTP code.'],
      expected: 'A one-page diagram showing where business logic depends on details it should not, and which files would change if the backend changed.',
    },
    scenario: { id: 'm6-l4-scenario', question: 'The company moves from Firebase to its own REST API. In a well-layered app, which part changes most?', options: ['Every widget', 'The data layer (repositories and data sources)', 'The theme', 'The Android manifest'], correctIndex: 1, explanation: 'Layering keeps backend changes inside the data layer.' },
  },
  'm6-l1': {
    underTheHood: `Each storage option maps to something on the device. **SharedPreferences** writes small key-value data to the platform's own store (SharedPreferences XML on Android, NSUserDefaults on iOS). **sqflite** and **Drift** use SQLite database files in the app's private directory. **Hive** and similar packages write their own files. None of these are encrypted by default; secrets belong in \`flutter_secure_storage\`, which uses the Android Keystore and iOS Keychain.`,
    atWork: `Apps cache API data for offline use, store user settings, and keep auth tokens. Reviews check that tokens are in secure storage, that database schema changes include migrations, and that the app behaves when storage is cleared by the user or the OS.`,
    useWhen: ['SharedPreferences for small settings like theme or onboarding seen', 'SQLite (sqflite or Drift) for structured, queryable data', 'Secure storage for tokens and secrets'],
    avoidWhen: ['Storing passwords or tokens in SharedPreferences', 'Storing large lists as one JSON string in SharedPreferences'],
    platformTask: {
      title: 'Find your app\'s data on the device',
      steps: ['Save a setting with SharedPreferences and a row with sqflite in a debug build on an Android emulator.', 'In Android Studio, open View → Tool Windows → Device Explorer and browse to `/data/data/<your.package>/`.', 'Find the shared_prefs XML file and the databases folder, and open the XML file.'],
      expected: 'You can see your saved setting in plain text in the XML file, which makes it obvious why secrets must go into secure storage.',
    },
    scenario: { id: 'm6-l1-scenario', question: 'A security review finds the user\'s auth token in a plain-text file on a rooted phone. What is the fix?', options: ['Rename the key', 'Store the token with flutter_secure_storage (Keystore and Keychain)', 'Base64-encode it', 'Store it in a global variable'], correctIndex: 1, explanation: 'Platform secure storage is designed for secrets; encoding is not encryption.' },
  },
  'm6-l2': {
    underTheHood: `An HTTP request from Flutter goes through Dart's \`dart:io\` HttpClient on mobile and desktop, and through the browser's fetch on the web (which adds CORS rules). Android blocks plain \`http://\` traffic by default and requires the INTERNET permission in release builds' manifest. JSON is decoded into maps and lists, then mapped into typed models, often with generated code from \`json_serializable\`.`,
    atWork: `Teams use an API client (usually Dio) with interceptors for auth headers, token refresh, logging and retries, and handle timeouts and error responses consistently. Back-end developers share API contracts through OpenAPI (Swagger) docs, from which some teams generate Dart client code.`,
    useWhen: ['Dio for apps that need interceptors, cancellation and consistent error handling', 'Typed models for every API response'],
    avoidWhen: ['Calling APIs directly from widgets everywhere', 'Shipping an app that only works over http:// to a test server'],
    platformTask: {
      title: 'Find the release-only network bug',
      steps: ['In a new project, call any public API and run in debug: it works.', 'Open `android/app/src/main/AndroidManifest.xml` (the main one, not the debug one) and check for `<uses-permission android:name="android.permission.INTERNET"/>`.', 'Compare with `android/app/src/debug/AndroidManifest.xml` and note where the permission appears.'],
      expected: 'You discover that debug builds get the INTERNET permission from the debug manifest, so a missing permission in the main manifest only breaks release builds.',
    },
    scenario: { id: 'm6-l2-scenario', question: 'API calls work in debug but fail in the Play Store build with no response at all. What is a classic cause?', options: ['Dart is slower in release', 'The INTERNET permission is missing from the main AndroidManifest.xml', 'The API is down only for release builds', 'Release builds cannot use Dio'], correctIndex: 1, explanation: 'Debug builds include the permission through the debug manifest; release builds need it in the main one.' },
  },
  'm6-l3': {
    underTheHood: `Firebase is a set of Google Cloud services with client SDKs. The FlutterFire CLI (\`flutterfire configure\`) registers your Android and iOS apps with a Firebase project and generates \`firebase_options.dart\`. Firestore keeps a local cache and syncs over a persistent connection, which is why its listeners update in real time and work offline. Push notifications go through Firebase Cloud Messaging to Google services on Android and to APNs on iOS.`,
    atWork: `Firebase is the most common backend for Flutter MVPs and many production apps. Real projects use separate Firebase projects for development and production, write and test Firestore security rules, and keep an eye on billing in the Blaze plan.`,
    useWhen: ['Fast MVPs with auth, a database and push notifications', 'Realtime features like chat or live order status'],
    avoidWhen: ['Complex relational reporting queries that Firestore does not support well', 'Shipping with open security rules'],
    platformTask: {
      title: 'Connect a real Firebase project',
      steps: ['Create a free Firebase project and run `flutterfire configure` in a Flutter project.', 'Look at the generated `lib/firebase_options.dart` and the files added under android/ and ios/.', 'Open Firestore in the console, switch to the Rules tab and read the default rules.'],
      expected: 'An app connected to Firebase, an understanding of which files link the app to the project, and a clear view of the rules that protect your data.',
    },
    scenario: { id: 'm6-l3-scenario', question: 'Push notifications work on Android but never arrive on iOS. Which platform piece is most often missing?', options: ['A Dart package', 'The APNs key uploaded to Firebase and the Push Notifications capability enabled in Xcode', 'A Google Play account', 'An internet permission'], correctIndex: 1, explanation: 'iOS push goes through Apple Push Notification service, which needs its own key and capability.' },
  },
};
