import axios from "axios";

export const axiosRequest = axios.create({
    baseURL: import.meta.env.VITE_APP_API,
});

axiosRequest.interceptors.request.use(
    (config) => {
        // Получение токена из локального хранилища
        const accessToken = localStorage.getItem('access_token');
        if (accessToken) {
            // Добавляем токен в заголовки запроса
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        console.error("Request Error:", error);
        return Promise.reject(error);
    }
);

// axiosRequest.interceptors.response.use(
//     (response) => {
//         return response;
//     },
//     (error) => {
//         console.error("API Error:", error);
//         return Promise.reject(error);
//     }
// );
