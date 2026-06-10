import type { HanziEntry, LevelKey } from '../types';
import { hsk1 } from './hsk1';
import { hsk2 } from './hsk2';
import { hsk3 } from './hsk3';

export { hsk1, hsk2, hsk3 };

export function getPool(level: LevelKey): HanziEntry[] {
  switch (level) {
    case '1':
      return hsk1;
    case '2':
      return hsk2;
    case '3':
      return hsk3;
    case '12':
      return [...hsk1, ...hsk2];
    case '123':
      return [...hsk1, ...hsk2, ...hsk3];
  }
}
