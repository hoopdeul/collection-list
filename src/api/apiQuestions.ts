import axios from "axios";
import { Question } from "../types/components";
import { QuestionParams } from "../helpers/buildQuestionParams";

const BASE_URL = import.meta.env.VITE_BASE_API_URL;

interface QuestionsResponce {
  data: Question[];
  total: number;
}

export const getQuestions = async (page = 1, limit = 10, filters: QuestionParams = {}, signal?: AbortSignal): Promise<QuestionsResponce> => {
  const response = await axios.get<QuestionsResponce>(`${BASE_URL}questions/public-questions`, {
    params: {
      page,
      limit,
      ...filters
    },
    signal
  });

  return response.data;
};

export const getQuestionById = async (id: number, signal?: AbortSignal): Promise<Question> => {
  try {
    const response = await axios.get<Question>(`${BASE_URL}questions/public-questions/${id}`, {
      headers: { accept: "application/json" },
      signal
    });

    return response.data;
  } catch (error) {
    console.error("Ошибка получения вопроса:", error);
    throw error;
  }
};
