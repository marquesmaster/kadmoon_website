/**
 * Industry systems: custom software for one industry, chosen from keyword
 * research (DataForSEO, US). They render at /services/<slug> with the service
 * template, with three example screens each (components/screens-ind-*.tsx).
 */
import type { Service } from './services';
import { industriesA } from './industries-A';
import { industriesB } from './industries-B';
import { industriesC } from './industries-C';
import { industriesD } from './industries-D';

export const industries: Service[] = [...industriesA, ...industriesB, ...industriesC, ...industriesD];
