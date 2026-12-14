import type { Department } from '../types/editorial';

export const DEPARTMENTS: Department[] = [
  {
    slug: 'politics',
    exeTitle: 'POLITICS.exe',
    navLabel: 'Politics',
    subtitle: 'Power, coalitions & constitutional craft',
    description:
      'Indian politics, political theory, governance, ideology, elections and international relations.',
    accentHex: '#FF8A00',
    secondaryHex: '#4D0F1E',
    softTintHex: '#FFF2E0',
    patternType: 'squiggles',
    accentBgClass: 'bg-[#FFF2E0] dark:bg-[#4D0F1E]/40',
    accentTextClass: 'text-[#8E2A0B] dark:text-[#FFA940]',
    editorialTag: 'CIVIC ARCHITECTURE',
  },
  {
    slug: 'mind',
    exeTitle: 'MIND.exe',
    navLabel: 'Psychology',
    subtitle: 'Cognitive biases & everyday mental loops',
    description:
      'Psychology, cognitive biases, human behaviour, decision-making and everyday mental patterns.',
    accentHex: '#C69CE3',
    secondaryHex: '#26165C',
    softTintHex: '#F4ECFA',
    patternType: 'doodle-hearts',
    accentBgClass: 'bg-[#F4ECFA] dark:bg-[#26165C]/45',
    accentTextClass: 'text-[#47259B] dark:text-[#D9B6F2]',
    editorialTag: 'COGNITIVE ATLAS',
  },
  {
    slug: 'society',
    exeTitle: 'SOCIETY.exe',
    navLabel: 'Society',
    subtitle: 'History, status, cinema & social change',
    description:
      'Indian society, history, traditions, cinema, culture and social change.',
    accentHex: '#C6F963',
    secondaryHex: '#264942',
    softTintHex: '#EFFCE0',
    patternType: 'diagonal-stripes',
    accentBgClass: 'bg-[#EFFCE0] dark:bg-[#264942]/50',
    accentTextClass: 'text-[#1D4B41] dark:text-[#C6F963]',
    editorialTag: 'CULTURAL FIELDWORK',
  },
  {
    slug: 'curiosity',
    exeTitle: 'CURIOSITY.exe',
    navLabel: 'Curiosity',
    subtitle: 'Science, AI, game theory & economics',
    description:
      'Science, technology, artificial intelligence, economics and environment.',
    accentHex: '#00D6F0',
    secondaryHex: '#2128B4',
    softTintHex: '#E5F9FC',
    patternType: 'globe-loops',
    accentBgClass: 'bg-[#E5F9FC] dark:bg-[#2128B4]/40',
    accentTextClass: 'text-[#1B239E] dark:text-[#4AE7FA]',
    editorialTag: 'SYSTEMS & SCIENCE',
  },
  {
    slug: 'meme',
    exeTitle: 'MEME.exe',
    navLabel: 'Memes',
    subtitle: 'Verified internet folklore meets theory',
    description:
      'Authentic internet memes, cultural humour and meme-based explanations with verified provenance.',
    accentHex: '#F46CE8',
    secondaryHex: '#6422C9',
    softTintHex: '#FDEBFB',
    patternType: 'sunburst-rays',
    accentBgClass: 'bg-[#FDEBFB] dark:bg-[#6422C9]/40',
    accentTextClass: 'text-[#6422C9] dark:text-[#FA90F0]',
    editorialTag: 'AUTHENTIC ARCHIVE',
  },
  {
    slug: 'play',
    exeTitle: 'PLAY.exe',
    navLabel: 'Play',
    subtitle: 'Quizzes, timelines & concept flashcards',
    description:
      'Quizzes, timelines, knowledge games and interactive challenges.',
    accentHex: '#E9E900',
    secondaryHex: '#111618',
    softTintHex: '#FCFCD4',
    patternType: 'zigzag',
    accentBgClass: 'bg-[#FCFCD4] dark:bg-[#E9E900]/18',
    accentTextClass: 'text-[#5C5C00] dark:text-[#F0F032]',
    editorialTag: 'INTERACTIVE LAB',
  },
];

export function getDepartmentBySlug(slug: string): Department {
  return DEPARTMENTS.find((d) => d.slug === slug) ?? DEPARTMENTS[0];
}
