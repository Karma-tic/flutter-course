import React, { useState, useRef, useEffect } from 'react';
import { Award, Printer, Download, X, ShieldAlert, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { coreLessons as allLessons } from '../data/curriculum';

export interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultLearnerName?: string;
  onSaveName?: (name: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  defaultLearnerName = '',
  onSaveName,
}) => {
  const { progress } = useProgress();
  const totalLessons = allLessons.length;
  const completedCount = progress.completedLessons.length;
  const percentage = Math.round((completedCount / (totalLessons || 1)) * 100);
  const isEligible = completedCount >= totalLessons && totalLessons > 0;
  const remainingLessons = Math.max(0, totalLessons - completedCount);

  const [name, setName] = useState(defaultLearnerName || 'Learner Name');
  const certRef = useRef<HTMLDivElement>(null);

  // Trigger celebration confetti ONLY when course is fully completed (100%)
  useEffect(() => {
    if (isOpen && isEligible) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [isOpen, isEligible]);

  const certId = `KX-FLUTTER-${allLessons.length}-${Math.abs(
    name.split('').reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)
  ).toString(16).toUpperCase().padStart(8, '0')}`;

  const completionDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (!isOpen) return null;

  const handlePrint = () => {
    if (!isEligible) {
      alert('You must complete 100% of the course to print your certificate.');
      return;
    }
    window.print();
  };

  const handleDownloadPdf = () => {
    if (!isEligible) {
      alert(`You must complete every lesson in the main course (${allLessons.length} lessons) to download your certificate.`);
      return;
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'pt',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Background border - Flutter Sky Blue
    doc.setDrawColor(2, 132, 199); // #ff6433 Sky-600
    doc.setLineWidth(4);
    doc.rect(25, 25, pageWidth - 50, pageHeight - 50);

    doc.setDrawColor(226, 232, 240); // Slate-200 inner border
    doc.setLineWidth(1.5);
    doc.rect(32, 32, pageWidth - 64, pageHeight - 64);

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(26);
    doc.setTextColor(15, 23, 42); // Slate-900
    doc.text('KARMATIX FLUTTER ACADEMY', pageWidth / 2, 95, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(2, 132, 199); // Sky-600
    doc.text('Certificate of Completion', pageWidth / 2, 125, { align: 'center' });

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(13);
    doc.setTextColor(100, 116, 139); // Slate-500
    doc.text('This is proudly presented to', pageWidth / 2, 175, { align: 'center' });

    // Recipient Name
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor(15, 23, 42);
    doc.text(name, pageWidth / 2, 220, { align: 'center' });

    doc.setDrawColor(2, 132, 199);
    doc.setLineWidth(2);
    doc.line(pageWidth / 2 - 180, 232, pageWidth / 2 + 180, 232);

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(71, 85, 105);
    doc.text(
      'for completing the Karmatix Flutter platform course: architecture, tooling, UI system,',
      pageWidth / 2,
      270,
      { align: 'center' }
    );
    doc.text(
      'state and data, the Android and iOS platforms, release and operations, and real-world projects.',
      pageWidth / 2,
      290,
      { align: 'center' }
    );

    // Metadata
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Issued Date: ${completionDate}`, 80, 420);
    doc.text(`Credential ID: ${certId}`, 80, 440);
    doc.text('Issued by: Karmatix (https://karmatix.in)', 80, 460);

    doc.text('Authorized Signature', pageWidth - 190, 420);
    doc.setFont('helvetica', 'bold');
    doc.text('Karmatix Education Board', pageWidth - 190, 440);

    // Disclaimer
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      '* Certificate of completion (not an accredited qualification). Generated client-side for curriculum accomplishment.',
      pageWidth / 2,
      pageHeight - 45,
      { align: 'center' }
    );

    doc.save(`Karmatix_Flutter_Certificate_${certId}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className={`p-2.5 rounded-xl ${
              isEligible
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400'
                : 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400'
            }`}
          >
            {isEligible ? <Award className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>{isEligible ? 'Course Completion Certificate' : 'Course Certificate (Locked)'}</span>
              {isEligible ? (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  Unlocked ✓
                </span>
              ) : (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {percentage}% Completed
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isEligible
                ? `Congratulations! You have completed all ${allLessons.length} lessons of the main course and earned this certificate.`
                : `Complete all ${allLessons.length} main-course lessons and pass their quizzes to unlock your certificate. The optional exam track is not required.`}
            </p>
          </div>
        </div>

        {/* Milestone Status Banner when Locked */}
        {!isEligible && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 dark:border-amber-900/50 dark:bg-amber-950/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Milestone Requirement: 100% Course Completion</span>
              </span>
              <span className="text-sm font-extrabold text-amber-950 dark:text-amber-200">
                {completedCount} of {totalLessons} Lessons ({percentage}%)
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-2.5 w-full rounded-full bg-amber-200/60 dark:bg-amber-900/50 overflow-hidden">
              <div
                className="h-full bg-amber-600 dark:bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200 pt-0.5">
              <span>
                🎯 <strong>{remainingLessons} lesson{remainingLessons === 1 ? '' : 's'}</strong> remaining to unlock
              </span>
              <Link
                to="/course"
                onClick={onClose}
                className="inline-flex items-center gap-1 font-bold text-amber-800 dark:text-amber-300 hover:underline"
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Name input (enabled only when 100% eligible) */}
        {isEligible ? (
          <div className="mb-6 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-3 border border-slate-200 dark:border-slate-700">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
              Learner Full Name:
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (onSaveName) onSaveName(e.target.value);
              }}
              placeholder="Enter your full name"
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        ) : (
          <div className="mb-6 bg-slate-100/70 dark:bg-slate-800/30 p-3.5 rounded-xl text-xs text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <span>Name customization will be unlocked once all {allLessons.length} main-course lessons are completed.</span>
            <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
              Locked 🔒
            </span>
          </div>
        )}

        {/* Certificate Preview Card */}
        <div className="relative rounded-2xl overflow-hidden shadow-inner">
          {/* Overlay when locked */}
          {!isEligible && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/60 backdrop-blur-xs p-6 text-center">
              <div className="rounded-3xl border border-amber-300/80 bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-2xl max-w-md space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 shadow-inner">
                  <Lock className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Certificate Locked
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    You have completed <strong>{completedCount} of {totalLessons}</strong> lessons ({percentage}%).
                    Complete all remaining <strong>{remainingLessons}</strong> lessons and pass their concept quizzes to generate your official, printable PDF credential.
                  </p>
                </div>
                <Link
                  to="/course"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-flutter-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-flutter-700 transition"
                >
                  <span>Resume Next Lesson</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          <div
            ref={certRef}
            className={`print-page border-4 border-sky-600 dark:border-sky-500 p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-white via-sky-50/20 to-slate-50 dark:from-slate-900 dark:via-sky-950/20 dark:to-slate-950 text-center relative ${
              !isEligible ? 'filter blur-[2px] opacity-40 select-none pointer-events-none' : ''
            }`}
          >
            {/* Subtle watermark seal */}
            <div className="absolute right-6 bottom-6 opacity-10 pointer-events-none">
              <img src={`${import.meta.env.BASE_URL}brand/logo.svg`} alt="" className="w-48 h-48" />
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-xs font-semibold uppercase tracking-widest">
                Karmatix Educational Platform
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Certificate of Completion
              </h1>

              <p className="text-sm italic text-slate-500 dark:text-slate-400">
                This certificate verifies that
              </p>

              <div className="py-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-sky-600 dark:text-sky-400 border-b-2 border-sky-200 dark:border-sky-800 inline-block pb-1 px-8">
                  {name || 'Your Full Name'}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
                has successfully completed every part of the <strong>Karmatix Flutter</strong> platform course, covering <strong>Flutter's architecture and rendering, the Dart toolchain and ecosystem, state and app architecture, data and backends, the Android and iOS platforms, and release and production operations</strong>.
              </p>

              <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 mt-6">
                <div className="text-left space-y-1">
                  <p><strong>Issued On:</strong> {completionDate}</p>
                  <p><strong>Credential ID:</strong> <span className="font-mono">{certId}</span></p>
                  <p><strong>Issuer:</strong> Karmatix (<a href="https://karmatix.in" className="underline">karmatix.in</a>)</p>
                </div>
                <div className="text-right sm:self-end">
                  <p className="font-serif italic text-base text-slate-800 dark:text-slate-200 font-bold">Karmatix Academy</p>
                  <p className="text-[11px] text-slate-400">Academic Review Board</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <p>
            <strong>Official Notice:</strong> This is a client-side certificate of educational curriculum completion upon finishing every lesson of the main course. It is issued for personal achievement and portfolio presentation.
          </p>
        </div>

        {/* Action Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 no-print">
          <button
            onClick={handlePrint}
            disabled={!isEligible}
            title={!isEligible ? 'Complete 100% of the course to unlock printing' : undefined}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
              isEligible
                ? 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-slate-400 cursor-not-allowed opacity-60'
            }`}
          >
            <Printer className="w-4 h-4 mr-1.5" />
            Print Certificate
          </button>
          <button
            onClick={handleDownloadPdf}
            disabled={!isEligible}
            title={!isEligible ? 'Complete 100% of the course to unlock PDF download' : undefined}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-colors ${
              isEligible
                ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
                : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed opacity-60'
            }`}
          >
            {isEligible ? <Download className="w-4 h-4 mr-1.5" /> : <Lock className="w-4 h-4 mr-1.5" />}
            {isEligible ? 'Download PDF' : 'Download Locked (100% Required)'}
          </button>
        </div>
      </div>
    </div>
  );
};
