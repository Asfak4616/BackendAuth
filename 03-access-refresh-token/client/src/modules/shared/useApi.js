import axios from "axios";
import { useAuthContext } from "../auth/context/useAuthContext";

export default function useAPi(){
    const authContext = useAuthContext()

    const api = axios.create({
        baseURL:"/api",
        withCredentials:true
    })

    api.interceptors.request.use(config =>{
        if (authContext.accessToken) {
            config.headers.Authorization = `Bearer ${authContext.accessToken}`
        }

        return config
    })

    return api
}

