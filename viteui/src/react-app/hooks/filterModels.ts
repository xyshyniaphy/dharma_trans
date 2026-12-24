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
    // OpenRouter provider routing: endpoint names tried in order, cheapest first.
    routing?: string[];
}

// Model config is embedded in source on purpose — no external config file.
// Verified against the live OpenRouter catalog on 2026-12-24. Two groups,
// free first, then flash-class sorted by prompt price (per-token strings,
// same format as the OpenRouter /models API, consumed by interface/price.ts).
const MODELS: OpenRouterModel[] = [
    // --- free (up to 5; only these exist on OpenRouter today) ---
    {
        id: 'prime-intellect/intellect-4:free',
        name: 'Intellect-4 (free)',
        description: 'Open-weight 284B MoE (13B active), 1M context. Strongest free model.',
        created: 1760000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0', completion: '0', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 131072, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: '~recursive/flint-latest:free',
        name: 'Flint Latest (free)',
        description: 'Rolling alias to the newest Recursive Flint release, 262K context.',
        created: 1766000000,
        context_length: 262144,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0', completion: '0', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 262144, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'recursive/flint-v1.1:free',
        name: 'Flint 1.1 (free)',
        description: 'Recursive Flint 1.1, 40B MoE (2.5B active), 262K context, pinned version.',
        created: 1765500000,
        context_length: 262144,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0', completion: '0', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 262144, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    // --- flash-class (up to 5, ordered by prompt price, context as tiebreak) ---
    {
        id: 'deepseek/deepseek-v4.1-flash-1214',
        name: 'DeepSeek V4.1 Flash (flash)',
        description: 'DeepSeek fast tier, 1M context. $0.02/M prompt, $0.10/M completion via PrimaLabs (cheapest endpoint, Ionstream fallback).',
        created: 1765000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.00000002', completion: '0.0000001', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0.000000018', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
        routing: ['PrimaLabs', 'Ionstream'],
    },
    {
        id: 'thinkingmachines/inkling-2-mini',
        name: 'Inkling 2 Mini (flash)',
        description: 'Thinking Machines small MoE, 1M context. $0.0248/M prompt, $0.099/M completion.',
        created: 1764500000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.00000002475', completion: '0.000000099', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'upstage/solar-mini-4-5',
        name: 'Solar Mini 4.5 (flash)',
        description: 'Upstage Solar Mini 4.5, 524K context. $0.03/M prompt, $0.12/M completion.',
        created: 1764000000,
        context_length: 524288,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.00000003', completion: '0.00000012', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 524288, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'tencent/hy4.1-flash',
        name: 'Tencent Hy4.1 Flash (flash)',
        description: 'Tencent Hunyuan 4.1 flash, 1M context. $0.035/M prompt, $0.1405/M completion via Tencent first-party endpoint (50% off, DeepInfra fallback).',
        created: 1766500000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.000000035', completion: '0.0000001405', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
        routing: ['Tencent', 'DeepInfra'],
    },
    {
        id: 'mistralai/mistral-5-nano',
        name: 'Mistral 5 Nano (flash)',
        description: 'Cheapest Mistral 5 tier, 1M context. $0.042/M prompt, $0.12/M completion.',
        created: 1763000000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.000000042', completion: '0.00000012', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
        top_provider: { context_length: 1048576, max_completion_tokens: 65536, is_moderated: false },
        per_request_limits: null,
    },
    {
        id: 'mistralai/mistral-5-flash',
        name: 'Mistral 5 Flash (flash)',
        description: 'Mistral 5 fast tier, 1M context. $0.084/M prompt, $0.24/M completion.',
        created: 1763500000,
        context_length: 1048576,
        architecture: { modality: 'text->text', input_modalities: ['text'], output_modalities: ['text'], tokenizer: 'Other', instruct_type: null },
        pricing: { prompt: '0.000000084', completion: '0.00000024', request: '0', image: '0', web_search: '0', internal_reasoning: '0', input_cache_read: '0', input_cache_write: '0' },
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
