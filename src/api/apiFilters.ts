import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_API_URL;

interface ListResponse<T> {
  data: T[];
}

export const getList = async <T = unknown>(endpoint: string): Promise<ListResponse<T>> => {
    const res = await axios.get<ListResponse<T>>(`${BASE_URL}${endpoint}`, {
      params: {
        page: 1,
        limit: 100
      }
    });

    return res.data;
};
