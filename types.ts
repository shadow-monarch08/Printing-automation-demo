import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TechItem {
  label: string;
  value: string;
  color: string;
}

export enum SectionId {
  HERO = 'hero',
  PROBLEM = 'problem',
  SOLUTION = 'solution',
  WORKFLOW = 'workflow',
  QUEUE = 'queue',
  PRIVACY = 'privacy',
  TECH = 'tech',
  FEATURES = 'features',
  CTA = 'cta',
}

export interface LevelConfig {
  id: SectionId;
  label: string;
  levelNumber: number;
}