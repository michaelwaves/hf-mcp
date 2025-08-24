import { HuggingFaceConfig } from './types.js';

/**
 * Load configuration from environment variables
 * @returns {HuggingFaceConfig} Configuration object
 */
export function loadConfig(): HuggingFaceConfig {
    return {
        baseUrl: process.env.HF_BASE_URL || 'https://huggingface.co'
    };
}