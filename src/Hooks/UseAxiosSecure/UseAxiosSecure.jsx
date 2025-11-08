import axios from "axios";
import { use, useEffect } from "react";
import { AuthContext } from "../../Context/AuthContext/AuthContext";
import { useNavigate } from "react-router";

const instance = axios.create({
    baseURL: 'http://localhost:3000'

});

const UseAxiosSecure = () => {
    const { user, signOutUser } = use(AuthContext);
    const navigate = useNavigate()
    useEffect(() => {
        // Request Interceptor
        const requestInterceptor = instance.interceptors.request.use((config) => {
            // console.log(config)
            const token = user.accessToken;
            if (token) {
                config.headers.authorization = ` Bearer ${token}`
            }
            return config
        })
        // Response Interceptor
        const responseInterceptor = instance.interceptors.response.use(res => {
            return res
        }, err => {
            // console.log(err)
            const status = err.status;
            if (status === 401 || status === 403) {
                console.log("Logout the user for bad request")
                signOutUser()
                    .then(() => {
                        // Navigate user to login page
                        navigate('/auth/login')
                    })
            }
        })
        return () => {
            instance.interceptors.request.eject(requestInterceptor);
            instance.interceptors.response.eject(responseInterceptor);
        }
    }, [user, signOutUser, navigate])
    return instance
};

export default UseAxiosSecure;  