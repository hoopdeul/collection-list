
import axios from "axios";
import {CollectionParams, Collection} from "../types/collections";

interface CollectionsResponse {
    data: Collection[];
    total: number;
    page: number;
    limit: number;
}


const BASE_URL = import.meta.env.VITE_BASE_API_URL;

export const getCollections = async (
    page = 1,
    limit = 10,
    filters: CollectionParams = {},
    signal?: AbortSignal
): Promise<CollectionsResponse> => {
    const response = await axios.get<CollectionsResponse>(
        `${BASE_URL}collections/public`,
        {
            params: {
                page,
                limit,
                ...filters
            },
            paramsSerializer: { indexes: null },
            signal
        }
    );

    return response.data;
};
