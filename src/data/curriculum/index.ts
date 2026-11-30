import { Lesson, Module } from '../../types';
import { modulesData } from './modules';
import { orderedLessons, coreLessons } from './assemble';

export const allModules: Module[] = modulesData;

/** All lessons in display order: core parts first, then the optional exam track. */
export const allLessons: Lesson[] = orderedLessons;

/** Lessons on the main platform path (excludes the optional exam track). */
export { coreLessons };

export const getLessonById = (id: string): Lesson | undefined => {
  return allLessons.find((l) => l.id === id);
};

export const getModuleById = (moduleId: string): Module | undefined => {
  return allModules.find((m) => m.id === moduleId);
};

export const getLessonsForModule = (moduleId: string): Lesson[] => {
  return allLessons.filter((l) => l.moduleId === moduleId);
};

export const getNextAndPrevLesson = (currentLessonId: string) => {
  const currentIndex = allLessons.findIndex((l) => l.id === currentLessonId);
  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  const prev = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const next = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return { prev, next };
};

export const searchLessons = (query: string): Lesson[] => {
  if (!query.trim()) return [];
  const q = query.toLowerCase();

  return allLessons.filter((lesson) => {
    return (
      lesson.title.toLowerCase().includes(q) ||
      lesson.description.toLowerCase().includes(q) ||
      lesson.goal.toLowerCase().includes(q) ||
      lesson.simpleExplanation.toLowerCase().includes(q) ||
      lesson.examAlerts.some((a) => a.toLowerCase().includes(q))
    );
  });
};

