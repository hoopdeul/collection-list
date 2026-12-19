import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_API_URL;

export const getQuestions = async (page = 1, limit = 10, filters = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}questions/public-questions`, {
      params: {
        page,
        limit,
        ...filters
      }
    });

    return response.data;
  } catch (error) {
    console.error("Ошибка получения вопросов:", error);
    throw error;
  }
};

export const getQuestionById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}questions/public-questions/${id}`, {
      headers: { accept: "application/json" }
    });
    return response.data;
  } catch (error) {
    console.error("Ошибка получения вопроса:", error);
    throw error;
  }
};
