import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_API_URL;

interface ListResponce<T> {
  data: T[];
}

export const getList = async <T = unknown>(endpoint: string): Promise<ListResponce<T>> => {
  try {
    const res = await axios.get<ListResponce<T>>(`${BASE_URL}${endpoint}`, {
      params: {
        page: 1,
        limit: 100
      }
    });

    return res.data;
  } catch (error) {
    console.error("Ошибка получения фильтров:", error);
    throw error;
  }
};
