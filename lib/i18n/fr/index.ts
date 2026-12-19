// The French (Canada) dictionary: English string -> French string.
// ui.json holds the strings of the interactive components and overrides the
// others. List the strings that still need an entry with scripts/i18n.mjs.
import s01 from './strings-01.json';
import s02 from './strings-02.json';
import s03 from './strings-03.json';
import s04 from './strings-04.json';
import s05 from './strings-05.json';
import s06 from './strings-06.json';
import s07 from './strings-07.json';
import s08 from './strings-08.json';
import s09 from './strings-09.json';
import s10 from './strings-10.json';
import s11 from './strings-11.json';
import ui from './ui.json';

export const fr: Record<string, string> = {
  ...s01,
  ...s02,
  ...s03,
  ...s04,
  ...s05,
  ...s06,
  ...s07,
  ...s08,
  ...s09,
  ...s10,
  ...s11,
  ...ui,
};
