import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// This sends your token automatically after you login
API.interceptors.request.use((req) => {
    const profile = localStorage.getItem('profile');
    if (profile) {
        req.headers.Authorization = `Bearer ${JSON.parse(profile).token}`;
    }
    return req;
});

export default API;