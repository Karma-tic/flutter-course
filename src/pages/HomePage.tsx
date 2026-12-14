import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Circle } from 'lucide-react';
import { siFlutter, siDart, siAndroid, siFirebase, siAndroidstudio } from 'simple-icons';
import { BrandIcon } from '../components/BrandIcon';
import { useProgress } from '../context/ProgressContext';
import { allLessons, coreLessons } from '../data/curriculum';
import { modules } from '../data/curriculum/modules';
import { ROADMAP_URL } from '../config/site';

interface HomePageProps {
  onOpenPlanner?: () => void;
  onOpenCertificate?: () => void;
}

const STACK = [
  { icon: siFlutter, label: 'Flutter', color: '#13b9fd' },
  { icon: siDart, label: 'Dart', color: '#40c4ff' },
  { icon: siAndroid, label: 'Android', color: undefined },
  { icon: siFirebase, label: 'Firebase', color: undefined },
  { icon: siAndroidstudio, label: 'Android Studio', color: undefined },
];

/**
 * Home page: the course itself. The Flutter roadmap lives only on
 * Karmatix Learn (learn.karmatix.in/roadmaps/flutter/), linked from here.
 */
export const HomePage: React.FC<HomePageProps> = () => {
  const { progress } = useProgress();
  const done = (id: string) => progress.completedLessons.includes(id);

  const coreDone = coreLessons.filter((l) => done(l.id)).length;
  const pct = Math.round((coreDone / (coreLessons.length || 1)) * 100);
  const resume =
    (progress.lastVisitedLessonId && allLessons.find((l) => l.id === progress.lastVisitedLessonId)) ||
    coreLessons.find((l) => !done(l.id)) ||
    coreLessons[0];
  const coreParts = modules.filter((m) => m.track !== 'exam');
  const examParts = modules.filter((m) => m.track === 'exam');

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="pb-12 pt-14 sm:pt-20">
        <p className="font-mono text-sm text-neutral-500">Karmatix Flutter Course</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-100 sm:text-6xl">
          Understand Flutter as a platform.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-400">
          How Flutter works under the hood, the tools and ecosystem around it, the Android and iOS platforms
          underneath it, and how real teams build, ship and run apps. Every lesson ends with a hands-on task on
          the real tools. No programming background assumed.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to={`/course/${resume.id}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-5 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90"
          >
            {coreDone > 0 ? 'Continue' : 'Start'}: {resume.title.length > 48 ? `${resume.title.slice(0, 48)}…` : resume.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={ROADMAP_URL}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-neutral-700 px-5 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            See the full Flutter roadmap <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="What you will use">
          {STACK.map((t) => (
            <li key={t.label} className="inline-flex h-9 items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 pl-2.5 pr-3.5 text-sm text-neutral-300">
              <BrandIcon icon={t.icon} className="h-4 w-4" color={t.color} />
              {t.label}
            </li>
          ))}
        </ul>
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 sm:p-6" aria-label="Your progress">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm text-neutral-400">
            <span className="text-2xl font-semibold text-neutral-100">{pct}%</span> of the course done
          </p>
          <p className="text-sm text-neutral-500">
            {coreDone} of {coreLessons.length} lessons · {coreParts.length} parts
          </p>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
          <div className="h-full rounded-full bg-ember transition-all" style={{ width: `${pct}%` }} />
        </div>
      </section>

      {/* Parts */}
      <section className="pt-14" aria-labelledby="parts-h">
        <h2 id="parts-h" className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl">The course</h2>
        <p className="mt-2 max-w-2xl text-neutral-400">
          Organised around the platform: what Flutter is and how it works, the tools around it, the systems it
          runs on, and how apps are released and run.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {coreParts.map((part) => {
            const lessons = allLessons.filter((l) => l.moduleId === part.id);
            const partDone = lessons.filter((l) => done(l.id)).length;
            return (
              <article key={part.id} className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ember-soft">{part.shortLabel}</span>
                  <span className="text-xs text-neutral-500">{partDone}/{lessons.length} done</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-neutral-100">{part.title.replace(/^[^:]+:\s*/, '')}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-400">{part.description}</p>
                <ol className="mt-4 space-y-1">
                  {lessons.map((l) => (
                    <li key={l.id}>
                      <Link
                        to={`/course/${l.id}`}
                        className="flex min-h-10 items-center gap-2.5 rounded-lg px-2 text-sm text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-neutral-100"
                      >
                        {done(l.id) ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0 text-neutral-600" />
                        )}
                        <span className="truncate">{l.title}</span>
                        <span className="ml-auto shrink-0 text-xs text-neutral-500">{l.durationMinutes}m</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </section>

      {/* Optional track */}
      <section className="pt-14" aria-labelledby="optional-h">
        <h2 id="optional-h" className="text-2xl font-semibold tracking-tight text-neutral-100">Optional: exams and interviews</h2>
        <p className="mt-2 max-w-2xl text-neutral-400">
          Only if you have a placement exam or coding round coming up. Not needed for the certificate.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {examParts.flatMap((part) => allLessons.filter((l) => l.moduleId === part.id)).slice(0, 1).map((l) => (
            <Link key={l.id} to={`/course/${l.id}`} className="rounded-2xl border border-neutral-800 p-4 transition-colors hover:border-neutral-600">
              <p className="font-medium text-neutral-100">Exam lessons</p>
              <p className="mt-1 text-sm text-neutral-400">Validation recipes, Kotlin and XML primer, the Student Details app.</p>
            </Link>
          ))}
          <Link to="/exam-prep" className="rounded-2xl border border-neutral-800 p-4 transition-colors hover:border-neutral-600">
            <p className="font-medium text-neutral-100">Mock tests</p>
            <p className="mt-1 text-sm text-neutral-400">Timed tests with explanations.</p>
          </Link>
          <Link to="/practice" className="rounded-2xl border border-neutral-800 p-4 transition-colors hover:border-neutral-600">
            <p className="font-medium text-neutral-100">Practice lab</p>
            <p className="mt-1 text-sm text-neutral-400">Dart drills and calculation problems.</p>
          </Link>
          <Link to="/crud-lab" className="rounded-2xl border border-neutral-800 p-4 transition-colors hover:border-neutral-600">
            <p className="font-medium text-neutral-100">CRUD lab</p>
            <p className="mt-1 text-sm text-neutral-400">Build a complete app step by step.</p>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
