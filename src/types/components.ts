export interface Filters {
    spec: number | null,
    skills: number[],
    complexity: number[],
    rate: number[],
    keywords: string;
}

export interface Question {
  id: number;
  title: string;
  description?: string;
  shortAnswer?: string;
  longAnswer?: string;
  complexity?: number;
  rate?: number;
  questionSpecializations: QuestionSpecialization[];
  questionSkills: QuestionSkill[];
  questionTopics: QuestionTopic[];
  keywords: string[];
}

export interface QuestionSkill {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionTopic {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionSpecialization {
  ownerId: string;
  archivedAt: string | null;
  skillIds: number[];
  id: number;
  title: string;
  slug: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
}