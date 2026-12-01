import type { IconName } from '../icons';
import type { Kind } from './types';

export const kinds: readonly Kind[] = ['work', 'school', 'free', 'mil'];

export const kindIcons: Record<Kind, IconName> = {
  work: 'briefcase',
  school: 'school',
  free: 'home',
  mil: 'shield',
};
