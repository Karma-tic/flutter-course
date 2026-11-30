import { PlatformLens } from '../../../types';
import { foundationsLens } from './foundations';
import { uiLens } from './ui';
import { architectureLens } from './architecture';
import { platformAndReleaseLens } from './platformAndRelease';

/** Platform lens for every existing core lesson, keyed by lesson id. */
export const lensMap: Record<string, PlatformLens> = {
  ...foundationsLens,
  ...uiLens,
  ...architectureLens,
  ...platformAndReleaseLens,
};
