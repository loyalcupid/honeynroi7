import { ReactNode } from 'react';

export interface UserInputs {
  mood: string;
  weather: string;
  task: string;
}

export interface CoffeeRecommendation {
  beanName: string;
  country: string;
  region: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  tastingNotes: string[];
  description: string;
  brewingTip: string;
  foodPairing: string;
}

export enum AppState {
  INPUT = 'INPUT',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface OptionItem {
  id: string;
  label: string;
  icon: ReactNode;
}