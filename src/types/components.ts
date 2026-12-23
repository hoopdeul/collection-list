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
  slug: string;
  description: string;
  code: string | null;
  imageSrc: string | null;
  keywords: string[];

  shortAnswer: string | null;
  longAnswer: string | null;

  status: string;
  rate: number;
  complexity: number;

  createdById: string | null;
  updatedById: string | null;

  questionSpecializations: QuestionSpecialization[];
  questionSkills: QuestionSkill[];
  questionTopics: QuestionTopic[];

  createdAt: string;
  updatedAt: string;
}

export interface QuestionSkill {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionTopic {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionSpecialization {
  id: number;
  ownerId: string | null;
  archivedAt: string | null;
  skillIds: number[];
  title: string;
  slug: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  keywords: string[];
  questionsCount: 1;
  specializations: object[];
}
