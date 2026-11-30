import React from 'react';
import { Cpu, Building2, Scale, Wrench, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { PlatformLens } from '../types';
import { RichTextRenderer } from './RichTextRenderer';

interface PlatformLensSectionsProps {
  lens: PlatformLens;
}

/** "How it works" and "where it fits" sections that sit above the code. */
export const PlatformInsightSections: React.FC<PlatformLensSectionsProps> = ({ lens }) => (
  <>
    <section id="under-the-hood" className="space-y-3">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
        <Cpu className="h-5 w-5 text-flutter-600 dark:text-flutter-400" />
        How It Works Under the Hood
      </h3>
      <div className="rounded-2xl border border-flutter-200/70 bg-flutter-50/30 p-5 text-sm leading-relaxed dark:border-flutter-900/50 dark:bg-flutter-950/20">
        <RichTextRenderer content={lens.underTheHood} />
      </div>
    </section>

    <section id="at-work" className="space-y-3">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
        <Building2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
        Where You Meet This at Work
      </h3>
      <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/30 p-5 text-sm leading-relaxed dark:border-indigo-900/50 dark:bg-indigo-950/20">
        <RichTextRenderer content={lens.atWork} />
      </div>
    </section>

    <section id="trade-offs" className="space-y-3">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
        <Scale className="h-5 w-5 text-amber-600 dark:text-amber-400" />
        When to Use It, When Not To
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-2">
            Good fit when
          </div>
          <ul className="space-y-2 text-sm">
            {lens.useWhen.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <span><RichTextRenderer content={item} /></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-red-200 bg-red-50/40 p-4 dark:border-red-900/50 dark:bg-red-950/20">
          <div className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300 mb-2">
            Think twice when
          </div>
          <ul className="space-y-2 text-sm">
            {lens.avoidWhen.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                <span><RichTextRenderer content={item} /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </>
);

/** Hands-on task done on the real tools, not a coding drill. */
export const PlatformTaskSection: React.FC<PlatformLensSectionsProps> = ({ lens }) => (
  <section
    id="platform-task"
    className="rounded-2xl border-2 border-flutter-300 bg-white p-6 shadow-xs dark:border-flutter-800 dark:bg-neutral-900 space-y-4"
  >
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
        <Wrench className="h-5 w-5 text-flutter-600 dark:text-flutter-400" />
        Try It on the Platform: {lens.platformTask.title}
      </h3>
      <span className="text-xs text-flutter-600 dark:text-flutter-400 font-semibold shrink-0">
        Hands-on
      </span>
    </div>
    <ol className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
      {lens.platformTask.steps.map((step, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-flutter-600 text-xs font-bold text-white">
            {i + 1}
          </span>
          <span className="pt-0.5"><RichTextRenderer content={step} /></span>
        </li>
      ))}
    </ol>
    <div className="rounded-xl bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200 flex items-start gap-2">
      <Eye className="h-4 w-4 shrink-0 mt-0.5" />
      <div>
        <span className="font-bold">What you should see: </span>
        <RichTextRenderer content={lens.platformTask.expected} />
      </div>
    </div>
  </section>
);
