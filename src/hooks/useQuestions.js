import { useEffect, useState } from "react";
import { getQuestions } from "../api/apiQuestions";
import { buildQuestionParams } from "../helpers/buildQuestionParams";
import { getTotalPages, getNextPage, getPrevPage, clampPage } from "../helpers/pagination";

export const PAGE_SIZE = 10;

export const useQuestions = (filters, debounceSearch, page, setPage) => {
  const [questions, setQuestions] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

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
        if (error.code === "ERR_CANCELED") return;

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

    fetchQuestions();

    return () => {
      controller.abort();
    };
  }, [page, spec, skillsKey, complexityKey, rateKey, debounceSearch, retryCount, setPage]);

  const retry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const goToNextPage = () => setPage(getNextPage(page, totalPages));

  const goToPrevPage = () => setPage(getPrevPage(page));

  const goToPage = (nextPage) => setPage(clampPage(nextPage, totalPages));

  return {
    questions,
    isLoading,
    error,
    retry,
    totalPages,
    goToNextPage,
    goToPrevPage,
    goToPage
  };
};
