import { Lesson, Module } from '../../types';
import { courseStructure } from './structure';
import { rawLessons } from './rawLessons';
import { lensMap } from './lens';

const lessonsById = new Map(rawLessons.map((l) => [l.id, l]));

/** Lessons in display order, re-homed into the platform-first parts. */
export const orderedLessons: Lesson[] = courseStructure.flatMap((part) =>
  part.lessonIds.map((id, index) => {
    const lesson = lessonsById.get(id);
    if (!lesson) {
      throw new Error(`Course structure references unknown lesson id "${id}"`);
    }
    const lens = lensMap[id] ?? lesson.lens;
    const baseQuiz = lesson.quiz || lesson.quizQuestions || [];
    const quiz = lens?.scenario ? [lens.scenario, ...baseQuiz] : baseQuiz;
    return {
      ...lesson,
      originalModuleId: lesson.moduleId,
      moduleId: part.id,
      order: index + 1,
      lens,
      quiz,
      quizQuestions: undefined,
    };
  })
);

export const coreLessons: Lesson[] = orderedLessons.filter(
  (l) => courseStructure.find((p) => p.id === l.moduleId)?.track === 'core'
);

export const modulesData: Module[] = courseStructure.map((part, index) => ({
  id: part.id,
  shortLabel: part.shortLabel,
  title: `${part.shortLabel}: ${part.title}`,
  description: part.description,
  order: index,
  icon: part.icon,
  track: part.track,
  examFocus: part.track === 'exam',
  lessons: orderedLessons
    .filter((l) => l.moduleId === part.id)
    .map((l) => ({
      id: l.id,
      moduleId: l.moduleId,
      title: l.title,
      durationMinutes: l.durationMinutes,
      difficulty: l.difficulty,
      order: l.order,
      hasExamAlert: l.examAlerts.length > 0,
    })),
}));
