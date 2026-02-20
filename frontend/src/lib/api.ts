import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface GenerateRequest {
    text: string;
    font_name: string;
    size?: number;
    color?: string;
    background_color?: string;
    padding?: number;
    output_format?: string;
}

export interface GenerateResponse {
    image_base64: string;
    format: string;
    width: number;
    height: number;
}

export const fetchFonts = async (): Promise<string[]> => {
    const response = await api.get<string[]>('/fonts');
    return response.data;
};

export const generatePreview = async (data: GenerateRequest): Promise<GenerateResponse> => {
    const response = await api.post<GenerateResponse>('/generate', data);
    return response.data;
};

export const getDownloadUrl = (data: GenerateRequest): string => {
    // Construct the URL directly for form submission or fetch, 
    // but since it's a POST for download, we might need a different approach 
    // or just use fetch with blob response in the component.
    return `${API_URL}/render`;
}
