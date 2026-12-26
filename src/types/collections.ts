
export interface CollectionSpecialization {
    id: number;
    title: string;
    slug: string;
    description?: string | null;
    imageSrc?: string | null;
}

export interface CollectionCompany {
    id: string;
    title: string;
    legalName?: string | null;
    description?: string | null;
    imageSrc?: string | null;
}

export interface CollectionAuthor {
    id: string;
    username: string;
}

export interface Collection {
    id: number;
    title: string;
    slug: string;
    description: string;
    imageSrc: string | null;
    isFree: boolean;
    type: string;
    createdAt: string;
    updatedAt: string;
    keywords: string[];
    createdBy: CollectionAuthor | null;
    company: CollectionCompany | null;
    specializations: CollectionSpecialization[];
    questionsCount: number;
    testQuestionsCount: number;
    tasksCount: number;
}
export interface CollectionParams {
    page?: number;
    limit?: number;
    type?: string;
    titleOrDescriptionSearch?: string;
    specializations?: number[];
    keywords?: string[];
    isFree?: boolean;
    companies?: string[];
    authorId?: string;
    createdAtFrom?: string;
    createdAtTo?: string;
}

export interface CollectionFilters {
    specializations: number[];
    search: string;
    isFree: boolean | null
}
