import { useMemo } from "react";
import { getQuestions } from "../api/apiQuestions";
import { buildQuestionParams } from "../helpers/buildQuestionParams";
import { Filters, Question } from "../types/components";
import { usePaginatedFetch } from "./usePaginatedFetch";

export const PAGE_SIZE = 10;

export const useQuestions = (
    filters: Filters,
    debounceSearch: string,
    page: number,
    setPage: (page: number) => void,
    collectionId?: number
) => {
    const { spec, skills, complexity, rate } = filters;

    // Стабильные ключи для массивов, чтобы не зависеть от ссылки на массив
    const skillsKey = skills.join(",");
    const complexityKey = complexity.join(",");
    const rateKey = rate.join(",");

    const params = useMemo(
        () =>
            buildQuestionParams(
                {
                    spec,
                    skills: skillsKey
                        ? skillsKey.split(",").map(Number)
                        : [],
                    complexity: complexityKey
                        ? complexityKey.split(",").map(Number)
                        : [],
                    rate: rateKey
                        ? rateKey.split(",").map(Number)
                        : []
                },
                debounceSearch,
                collectionId
            ),
        [spec, skillsKey, complexityKey, rateKey, debounceSearch, collectionId]
    );

    const { items, ...rest } = usePaginatedFetch<Question, typeof params>({
        page,
        pageSize: PAGE_SIZE,
        setPage,
        params,
        fetchFn: getQuestions
    });

    return {
        questions: items,
        ...rest
    };
};