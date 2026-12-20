import { Filters } from "../types/components";

export const emptyFilters: Filters = {
  spec: null,
  skills: [],
  complexity: [],
  rate: [],
  keywords: ""
};

const parseNumberArray = (value: string | null): number[] => {
  if (!value) return [];
  return value
    .split(",")
    .map((v) => Number(v.trim()))
    .filter((v) => Number.isFinite(v));
};

const parseNumber = (value: string | null): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

export const parseFilters = (searchParams: URLSearchParams): Filters => ({
  spec: parseNumber(searchParams.get("specializationId")),
  skills: parseNumberArray(searchParams.get("skills")),
  complexity: parseNumberArray(searchParams.get("complexity")),
  rate: parseNumberArray(searchParams.get("rate")),
  keywords: searchParams.get("titleOrDescription") ?? ""
});

export const parsePage = (searchParams: URLSearchParams): number => {
  const page = parseNumber(searchParams.get("page"));
  return page != null && page >= 1 ? page : 1;
};

export const serializeFilters = (filters: Filters): Record<string, string> => {
  const next: Record<string, string> = {};

  if (filters.spec != null) {
    next.specializationId = String(filters.spec);
  }
  if (filters.skills.length > 0) {
    next.skills = filters.skills.join(",");
  }
  if (filters.complexity.length > 0) {
    next.complexity = filters.complexity.join(",");
  }
  if (filters.rate.length > 0) {
    next.rate = filters.rate.join(",");
  }
  if (filters.keywords.trim().length > 0) {
    next.titleOrDescription = filters.keywords;
  }

  return next;
};
