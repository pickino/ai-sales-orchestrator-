import { usePage } from '@inertiajs/react';

export function useFastApi() {
    const { fast_api_url } = usePage().props;

    const callApi = async (endpoint: string, options: RequestInit = {}) => {
        const response = await fetch(`${fast_api_url}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });

        if (!response.ok) {
            throw new Error(`API call failed: ${response.statusText}`);
        }

        return response.json();
    };

    return { callApi };
}
