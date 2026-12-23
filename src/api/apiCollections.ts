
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
    params: CollectionParams,
    signal?: AbortSignal
): Promise<CollectionsResponse> => {
    const response = await axios.get<CollectionsResponse>(
        `${BASE_URL}collections/public`,
        {
            params,
            paramsSerializer: {
                indexes: null
            },
            signal
        }
    );

    return response.data;
};
