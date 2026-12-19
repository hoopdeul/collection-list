import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_API_URL;

export const getQuestions = async (page = 1, limit = 10, filters = {}, signal) => {
  const response = await axios.get(`${BASE_URL}questions/public-questions`, {
    params: {
      page,
      limit,
      ...filters
    },
    signal
  });

  return response.data;
};

export const getQuestionById = async (id, signal) => {
  try {
    const response = await axios.get(`${BASE_URL}questions/public-questions/${id}`, {
      headers: { accept: "application/json" },
      signal
    });

    return response.data;
  } catch (error) {
    console.error("Ошибка получения вопроса:", error);
    throw error;
  }
};
