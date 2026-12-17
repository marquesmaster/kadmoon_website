/**
 * Example screens that blog articles can embed. An article places one with a
 * paragraph that holds only `[[screen:<key>]]`. Every screen shows fictional
 * sample data.
 */
import type { ComponentType } from 'react';
import { serviceScreens } from './serviceScreens';
import { industryScreensA } from './screens-ind-A';
import { industryScreensB } from './screens-ind-B';
import { industryScreensC } from './screens-ind-C';
import { industryScreensD } from './screens-ind-D';

/** Screens of the industry systems, three per system. The first key of each system is its service slug. */
export const industryScreens: Record<string, { Screen: ComponentType; caption: string }> = {
  ...industryScreensA,
  ...industryScreensB,
  ...industryScreensC,
  ...industryScreensD,
};

export const postScreens: Record<string, { Screen: ComponentType; caption: string }> = {
  ...serviceScreens,
  ...industryScreens,
};
