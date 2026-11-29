import type { IconName } from '../components/icons';

/** Icon for each section id used in the top bar and the footer (ids match `navLinks` in data.ts). */
export const navIcons: Record<string, IconName> = {
  top: 'home',
  about: 'user',
  skills: 'code',
  work: 'briefcase',
  process: 'rocket',
  projects: 'folder',
  edu: 'building',
  achievements: 'trophy',
  faq: 'chat',
  contact: 'mail',
};
