/**
 * Example screens that blog articles can embed. An article places one with a
 * paragraph that holds only `[[screen:<key>]]`. Every screen shows fictional
 * sample data.
 */
import type { ComponentType } from 'react';
import { serviceScreens } from './serviceScreens';

/** Includes the three screens of each industry system (components/screens-ind-*.tsx). */
export const postScreens: Record<string, { Screen: ComponentType; caption: string }> = serviceScreens;
