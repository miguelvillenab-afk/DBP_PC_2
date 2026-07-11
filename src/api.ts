import axios from 'axios'
import type { AuthRes, LoginRq, ProductNewRq, Producto, RegisterRq } from './type';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use(config=>{
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
})

export const loginUser = async (data: LoginRq): Promise<AuthRes> => {
    const response = await api.post<AuthRes>('/auth/login', data);
    return response.data;
}

export const registerUser = async (data: RegisterRq): Promise<AuthRes> => {
    const response = await api.post<AuthRes>('/auth/register', data);
    return response.data;
}

export const newProduct = async (data: ProductNewRq): Promise<Producto> => {
    const response = await api.post<Producto>('/auth/register', data);
    return response.data;
}

export default api;