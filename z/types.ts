import React from 'react';

export interface Choice {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  loveLetter: string;
}

export interface QuizOption {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  reveal: string;
  isSomethingElse?: true;
  category?: 'movie' | 'city';
}

export type QuizItem = {
  type: 'normal';
  question: string;
  options: string[];
  isSpecial?: boolean;
} | {
  type: 'interactive';
  question: string;
  options: QuizOption[];
  prankType?: 'moving-buttons';
};
