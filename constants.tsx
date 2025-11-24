import React from 'react';
import { OptionItem } from './types';

// Icons as simple SVGs to avoid dependencies
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);
const CloudIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c0-3.037-2.463-5.5-5.5-5.5S6.5 15.963 6.5 19"/><path d="M19 19a3 3 0 0 1 0-6 2.5 2.5 0 0 0-3.4-1.6"/><path d="M10 11.4A4.5 4.5 0 0 1 18 10"/><path d="M9 19a6 6 0 0 1 0-12 5.5 5.5 0 0 1 4.5 2.4"/></svg>
);
const RainIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>
);
const SnowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10 14 4 4"/><path d="m20 17-4-4"/><path d="m14 10-4-4"/><path d="m4 7 4 4"/><path d="M14 22v-8"/><path d="M10 22v-8"/><path d="M22 10h-8"/><path d="M2 10h8"/><path d="M10 2v8"/><path d="M14 2v8"/></svg>
);

const SmileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>
);
const TiredIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 15s1.5-1 3-1 3 1 3 1"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
);
const StressIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12Z"/></svg> // Simplified shape
);
const CalmIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="14" y2="14"/></svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
);
const CoffeeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>
);
const CreativityIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.55-3 6v3a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-3c-1.81-1.45-3-3.62-3-6a7 7 0 0 1 7-7Z"/><path d="M9 17v1a3 3 0 1 0 6 0v-1"/></svg>
);


export const MOODS: OptionItem[] = [
  { id: 'happy', label: '행복함', icon: <SmileIcon /> },
  { id: 'tired', label: '피곤함', icon: <TiredIcon /> },
  { id: 'stressed', label: '스트레스', icon: <StressIcon /> },
  { id: 'calm', label: '차분함', icon: <CalmIcon /> },
  { id: 'excited', label: '설렘', icon: <CreativityIcon /> }, // Reuse icon
];

export const WEATHERS: OptionItem[] = [
  { id: 'sunny', label: '맑음', icon: <SunIcon /> },
  { id: 'cloudy', label: '흐림', icon: <CloudIcon /> },
  { id: 'rainy', label: '비', icon: <RainIcon /> },
  { id: 'snowy', label: '눈', icon: <SnowIcon /> },
];

export const TASKS: OptionItem[] = [
  { id: 'work', label: '업무/공부', icon: <BriefcaseIcon /> },
  { id: 'creative', label: '창작활동', icon: <CreativityIcon /> },
  { id: 'rest', label: '휴식', icon: <CoffeeIcon /> },
  { id: 'reading', label: '독서', icon: <BookIcon /> },
];