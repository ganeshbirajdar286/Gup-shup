import axios from "axios";
 const DB_URL=import.meta.env.VITE_DB_URL;
 export const axiosInstance = axios.create({
    baseURL:DB_URL, // You can set your API base URL here
    withCredentials:true,
    headers: {
        'Content-Type': 'application/json',
    },

});

