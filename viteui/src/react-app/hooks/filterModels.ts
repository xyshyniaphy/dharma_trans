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
// FREE-ONLY set, verified against the live OpenRouter catalog on 2026-12-24
// (prices are per-token strings, same format the OpenRouter /models API returns,
// consumed by interface/price.ts). All three force reasoning on; the app already
// renders delta.reasoning into the thinking panel.
const MODELS: OpenRouterModel[] = [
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
];

// kept for backward compatibility with previous fetch-based API
const fetchAndFilterModels = async (): Promise<OpenRouterModel[]> => {
    return MODELS;
};

export { MODELS, fetchAndFilterModels };
export type { OpenRouterModel };
