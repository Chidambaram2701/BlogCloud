import axios from 'axios';
import { BlogPost } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://13.233.112.179';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response ? error.response.data : error.message);
        return Promise.reject(error);
    }
);

export const getBlogs = async (): Promise<BlogPost[]> => {
    const response = await api.get('/blogs');
    return response.data;
};

export const getBlogById = async (id: string): Promise<BlogPost> => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
};

export const createBlog = async (blogData: Partial<BlogPost>): Promise<BlogPost> => {
    const response = await api.post('/blogs', blogData);
    return response.data;
};

export default api;
