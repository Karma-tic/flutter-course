import { Lesson } from '../../types';
import { module0Lessons } from './module0';
import { module1Lessons } from './module1';
import { module2Lessons } from './module2';
import { module3Lessons } from './module3';
import { module4Lessons } from './module4';
import { module5Lessons } from './module5';
import { module6Lessons } from './module6';
import { module7Lessons } from './module7';
import { module8Lessons } from './module8';
import { module9Lessons } from './module9';
import { module10Lessons } from './module10';
import { platformLessons } from './platformLessons';

/** Every lesson in the course, in authoring order (not display order). */
export const rawLessons: Lesson[] = [
  ...module0Lessons,
  ...module1Lessons,
  ...module2Lessons,
  ...module3Lessons,
  ...module4Lessons,
  ...module5Lessons,
  ...module6Lessons,
  ...module7Lessons,
  ...module8Lessons,
  ...module9Lessons,
  ...module10Lessons,
  ...platformLessons,
];
