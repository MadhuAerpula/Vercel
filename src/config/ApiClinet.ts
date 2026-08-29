import useAuth from '@/auth/store'
import axios from 'axios'
const ApiClinet = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8083/api/v1",
    headers: {
        "Content-Type": "application.json"
    },
    withCredentials: true,
    timeout: 1000
})
ApiClinet.interceptors.request.use(config => {
    const accessToken = useAuth.getState().accessToken
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
})

export default ApiClinet