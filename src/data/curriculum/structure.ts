import { ModuleTrack } from '../../types';

/**
 * Course structure, organised around the questions a person needs answered
 * to understand Flutter as a platform. Lessons keep their original ids so
 * saved progress in learners' browsers keeps working.
 */
export interface PartDefinition {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  icon: string;
  track: ModuleTrack;
  lessonIds: string[];
}

export const courseStructure: PartDefinition[] = [
  {
    id: 'part-1',
    shortLabel: 'Part 1',
    title: 'Meet the Platform',
    description: 'What Flutter is, who uses it, how it compares with other ways to build apps, and what the job market looks like.',
    icon: 'Compass',
    track: 'core',
    lessonIds: ['m0-l1', 'fp-l1', 'fp-l2'],
  },
  {
    id: 'part-2',
    shortLabel: 'Part 2',
    title: 'How Flutter Works Under the Hood',
    description: 'The framework, engine and embedder layers, how Dart is compiled and run, the widget, element and render trees, and how frames are drawn.',
    icon: 'Cpu',
    track: 'core',
    lessonIds: ['fp-l3', 'fp-l4', 'm2-l1', 'm9-l2'],
  },
  {
    id: 'part-3',
    shortLabel: 'Part 3',
    title: 'The Toolchain and Daily Workflow',
    description: 'SDKs, IDEs, flutter doctor, project anatomy, hot reload, DevTools, Git, pub.dev packages, and keeping Flutter up to date.',
    icon: 'Wrench',
    track: 'core',
    lessonIds: ['m0-l2', 'm0-l3', 'm0-l4', 'm0-l5', 'm1-l6', 'fp-l5'],
  },
  {
    id: 'part-4',
    shortLabel: 'Part 4',
    title: 'Just Enough Dart to Read Flutter Code',
    description: 'The parts of the Dart language you meet in every Flutter project: types and null safety, control flow, collections, classes and async code.',
    icon: 'Code2',
    track: 'core',
    lessonIds: ['m1-l1', 'm1-l2', 'm1-l3', 'm1-l4', 'm1-l5'],
  },
  {
    id: 'part-5',
    shortLabel: 'Part 5',
    title: 'The UI System: Layout, Theming and Polish',
    description: 'How Flutter lays out and paints screens, Material 3 theming, responsive design, animation, custom painting, accessibility and localisation.',
    icon: 'Layout',
    track: 'core',
    lessonIds: ['m2-l2', 'm2-l3', 'm2-l4', 'm2-l5', 'm2-l6', 'm8-l1', 'm8-l2', 'm8-l4'],
  },
  {
    id: 'part-6',
    shortLabel: 'Part 6',
    title: 'Input, Forms and Lists',
    description: 'How the platform handles keyboards, form state, validation feedback and long scrolling lists without running out of memory.',
    icon: 'CheckSquare',
    track: 'core',
    lessonIds: ['m3-l1', 'm3-l2', 'm3-l3', 'm3-l4', 'm3-l6', 'm4-l1', 'm4-l2', 'm4-l3'],
  },
  {
    id: 'part-7',
    shortLabel: 'Part 7',
    title: 'Navigation, State and App Architecture',
    description: 'How screens and routes work, where app data lives, the state management options the industry uses, and how real teams structure a codebase.',
    icon: 'Layers',
    track: 'core',
    lessonIds: ['m4-l4', 'm4-l5', 'm5-l1', 'm5-l2', 'm5-l3', 'm5-l4', 'm5-l5', 'm6-l4'],
  },
  {
    id: 'part-8',
    shortLabel: 'Part 8',
    title: 'Data, Backends and the Cloud',
    description: 'Storing data on the device, talking to REST APIs, Firebase, and choosing a backend with real costs and free tiers in mind.',
    icon: 'Database',
    track: 'core',
    lessonIds: ['m6-l1', 'm6-l2', 'm6-l3', 'fp-l6'],
  },
  {
    id: 'part-9',
    shortLabel: 'Part 9',
    title: 'Flutter on Android, iOS and Beyond',
    description: 'The operating systems underneath Flutter: Android lifecycle, intents, permissions, Gradle, platform channels, services, device hardware, and what changes on iOS, web and desktop.',
    icon: 'Smartphone',
    track: 'core',
    lessonIds: ['m7-l1', 'm7-l2', 'm7-l3', 'm7-l4', 'm7-l5', 'm7-l6', 'm7-l7', 'm8-l3', 'fp-l7'],
  },
  {
    id: 'part-10',
    shortLabel: 'Part 10',
    title: 'Quality, Release and Life After Launch',
    description: 'Testing, building and signing release apps, store publishing, CI/CD, and running an app in production: crashes, analytics, updates and store policies.',
    icon: 'ShieldCheck',
    track: 'core',
    lessonIds: ['m9-l1', 'm9-l3', 'm9-l4', 'fp-l8'],
  },
  {
    id: 'part-11',
    shortLabel: 'Part 11',
    title: 'Real-World Projects',
    description: 'Complete apps that bring the platform pieces together: storage, APIs, Firebase, broadcast receivers and foreground services.',
    icon: 'FolderGit2',
    track: 'core',
    lessonIds: ['m10-l3', 'm10-l4', 'm10-l5', 'm10-l6', 'm10-l7', 'm10-l8'],
  },
  {
    id: 'exam-track',
    shortLabel: 'Optional',
    title: 'Exam and Interview Track',
    description: 'Optional. For placement exams and coding rounds: validation recipes, the pure Kotlin and XML primer, the Student Details exam app, and discount calculation logic.',
    icon: 'Award',
    track: 'exam',
    lessonIds: ['m3-l5', 'm7-l8', 'm10-l1', 'm10-l2'],
  },
];
