interface OpenRouterModel {
    id: string;
    name: string;
    description: string;
    created: number;
    context_length: number;
    architecture: {
        modality: string;
        input_modalities: string[];
        output_modalities: string[];
        tokenizer: string;
        instruct_type: null;
    };
    pricing: {
        prompt: string;
        completion: string;
        request: string;
        image: string;
        web_search: string;
        internal_reasoning: string;
        input_cache_read: string;
        input_cache_write: string;
    };
    top_provider: {
        context_length: number;
        max_completion_tokens: number;
        is_moderated: boolean;
    };
    per_request_limits: null;
}

// Model config is embedded in source on purpose — no external config file.
// Catalog verified against OpenRouter on 2026-12-24 (prices are per-token strings,
// same format the OpenRouter /models API returns, consumed by interface/price.ts).
const MODELS: OpenRouterModel[] = [
    {
        id: 'prime-intellect/intellect-4:free',
        name: 'Intellect-4 (free)',
        description: 'Open-weight 284B MoE (13B active), 1M context. Free tier.',
        created: 1760000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0', completion: '0', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 131072, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'deepseek/deepseek-v4.1-flash-1214',
        name: 'DeepSeek V4.1 Flash',
        description: 'DeepSeek flagship flash class. Strong zh<->en. $0.02/M prompt, $0.10/M completion.',
        created: 1765000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.00000002', completion: '0.0000001', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'qwen/qwen4-35b-a3b',
        name: 'Qwen4 35B A3B',
        description: 'Qwen4 MoE (3B active), 1M context. Strong Chinese. $0.02/M prompt, $0.15/M completion.',
        created: 1764000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.00000002', completion: '0.00000015', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'mistralai/mistral-5-nano',
        name: 'Mistral 5 Nano',
        description: 'Cheapest Mistral 5 tier. Fast all-rounder. $0.042/M prompt, $0.12/M completion.',
        created: 1763000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.000000042', completion: '0.00000012', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: '~moonshotai/kimi-pro-latest',
        name: 'Kimi Pro (latest)',
        description: 'MoonshotAI Kimi Pro router (kimi-k3.1-pro). Cheap prompts. $0.30/M prompt, $8/M completion.',
        created: 1765500000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.0000003', completion: '0.000008', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
];

// kept for backward compatibility with previous fetch-based API
const fetchAndFilterModels = async (): Promise<OpenRouterModel[]> => {
    return MODELS;
};

export { MODELS, fetchAndFilterModels };
export type { OpenRouterModel };
