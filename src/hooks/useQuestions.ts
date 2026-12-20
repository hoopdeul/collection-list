import { useEffect, useState } from "react";
import { getTotalPages, getNextPage, getPrevPage, clampPage } from "../helpers/pagination";
import { getQuestions } from "../api/apiQuestions";
import { buildQuestionParams } from "../helpers/buildQuestionParams";
import { Filters, Question } from "../types/components";

export const PAGE_SIZE = 10;

export const useQuestions = (filters: Filters, debounceSearch: string, page: number, setPage: (page: number) => void) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  const { spec, skills, complexity, rate } = filters;

  const skillsKey = skills.join(",");
  const complexityKey = complexity.join(",");
  const rateKey = rate.join(",");

  useEffect(() => {
    const controller = new AbortController();

    const fetchQuestions = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getQuestions(
          page,
          PAGE_SIZE,
          buildQuestionParams(
            {
              spec,
              skills: skillsKey ? skillsKey.split(",").map(Number) : [],
              complexity: complexityKey ? complexityKey.split(",").map(Number) : [],
              rate: rateKey ? rateKey.split(",").map(Number) : []
            },
            debounceSearch
          ),
          controller.signal
        );

        if (controller.signal.aborted) return;

        const newTotalPages = getTotalPages(data.total, PAGE_SIZE);

        setTotalPages(newTotalPages);

        const correctedPage = clampPage(page, newTotalPages);

        if (correctedPage !== page) {
          setPage(correctedPage);
          return;
        }

        setQuestions(data.data);
      } catch (error) {
        if (error instanceof Error && error.name === "CanceledError") return;

        if (controller.signal.aborted) return;
        console.error("Ошибка загрузки вопросов:", error);
        setError(error);
        setQuestions([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void fetchQuestions();

    return () => {
      controller.abort();
    };
  }, [page, spec, skillsKey, complexityKey, rateKey, debounceSearch, setPage]);

  const goToNextPage = () => setPage(getNextPage(page, totalPages));

  const goToPrevPage = () => setPage(getPrevPage(page));

  const goToPage = (nextPage: number) => setPage(clampPage(nextPage, totalPages));

  return {
    questions,
    isLoading,
    error,
    totalPages,
    goToNextPage,
    goToPrevPage,
    goToPage
  };
};
