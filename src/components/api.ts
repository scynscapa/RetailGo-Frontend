import axios from 'axios';

let memoryToken: string | null = null;
export const setAccessToken = (token: string | null) => {
    memoryToken = token;
};

const api = axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true, // Mandated to send/receive cookies automatically
});

const refreshClient = axios.create({
    baseURL: 'http://localhost:8080',
    withCredentials: true,
});

// Request Interceptor: Inject Access Token
api.interceptors.request.use(
  (config) => {
    // In actual usage, fetch token dynamically from your state management
    if (memoryToken && config.headers) {
      config.headers.Authorization = `Bearer ${memoryToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle Token Expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (originalRequest.url?.includes('/public/refresh')) {
        console.error("Refresh token expired or invalid. Logging out.");
        setAccessToken(null);
        return Promise.reject(error);
    }

    // If 401 error and we haven't retried yet
    // if (error.response?.status === 401 && !originalRequest._retry) {
    //   originalRequest._retry = true;
    
    // if (error.response?.status === 401) {
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
        // if (originalRequest._retry || originalRequest.headers?.['_retry']) {
        //     return Promise.reject(error);
        // }

        originalRequest._retry = true;
        // originalRequest.headers = { 
        //     ...originalRequest.headers,
        //     '_retry': 'true'
        // };

      try {
        // Hit Go backend refresh endpoint (cookie is sent automatically)
        // const res = await axios.post(
        //   '/public/refresh',
        //   {},
        //   { withCredentials: true }
        // );
        const res = await refreshClient.post('/public/refresh');
        
        const newAccessToken = res.data.access_token;

        // console.log("DEBUG: Token value: ", newAccessToken);
        
        setAccessToken(newAccessToken);

        // Resend original failed request with new token
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh token expired or invalid -> Boot user to login page
        // window.location.href = '/public/login';
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;