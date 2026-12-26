import { Filters } from "../types/components";

export interface QuestionParams {
  specializationId?: number;
  skills?: string;
  skillFilterMode?: "ANY";
  complexity?: string;
  rate?: string;
  titleOrDescription?: string;
  collection?: number;
}

export const buildQuestionParams = (filters: Pick<Filters, "spec" | "skills" | "complexity" | "rate">, search: string, collection?: number): QuestionParams => ({
  ...(filters.spec != null && { specializationId: filters.spec }),
  ...(filters.skills.length > 0 && {
    skills: filters.skills.join(","),
    skillFilterMode: "ANY"
  }),
  ...(filters.complexity.length > 0 && {
    complexity: filters.complexity.join(",")
  }),
  ...(filters.rate.length > 0 && {
    rate: filters.rate.join(",")
  }),
  ...(search.trim().length > 0 && {
    titleOrDescription: search.trim()
  }),
  ...(collection != null && {
    collection
  })
});
