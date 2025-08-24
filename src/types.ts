/**
 * Common API response interfaces
 */
export interface HuggingFaceConfig {
    baseUrl: string;
    token?: string;
}

/**
 * Models API types
 */
export interface ModelSearchArgs {
    search?: string;
    author?: string;
    filter?: string;
    sort?: string;
    direction?: string;
    limit?: number;
    full?: boolean;
    config?: boolean;
}

export interface ModelInfoArgs {
    repo_id: string;
    revision?: string;
}

/**
 * Datasets API types
 */
export interface DatasetSearchArgs {
    search?: string;
    author?: string;
    filter?: string;
    sort?: string;
    direction?: string;
    limit?: number;
    full?: boolean;
    config?: boolean;
}

export interface DatasetInfoArgs {
    repo_id: string;
    revision?: string;
    full?: boolean;
}

export interface DatasetParquetArgs {
    repo_id: string;
    subset?: string;
    split?: string;
    n?: number;
}

export interface CroissantArgs {
    repo_id: string;
}