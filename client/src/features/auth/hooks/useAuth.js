import { setError, setLoading, setUser } from '../slices/auth.slice.js';
import { login, register, getMe } from '../services/auth.api.js';
import { useDispatch } from 'react-redux';


export function useAuth() {
    const dispatch = useDispatch();

    async function handleRegister(data) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const res = await register(data);
            dispatch(setUser(res.user));
            return true
        } catch (error) {
            console.log("Full error:", error);

            let errorMessage;

            if (error.response) {
                // Server responded with an HTTP error
                errorMessage = error.response.data?.message || "Something went wrong. Please try again.";
            }
            else if (error.request) {
                // Server is OFF or no response received
                errorMessage = "Server is not responding. Please try again later.";
            }
            else {
                // Request configuration error
                errorMessage = error.message || "Something went wrong";
            }

            dispatch(setError(errorMessage));
            return false
            
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin(data) {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const res = await login(data);
            dispatch(setUser(res.user));
            return true

        } catch (error) {

            console.log("Full error:", error);

            let errorMessage;

            if (error.response) {
                // Server responded with an HTTP error
                errorMessage = error.response.data?.message || "Something went wrong. Please try again.";
            }
            else if (error.request) {
                // Server is OFF or no response received
                errorMessage = "Server is not responding. Please try again later.";
            }
            else {
                // Request configuration error
                errorMessage = error.message || "Something went wrong";
            }

            dispatch(setError(errorMessage));
            return false

        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleGetMe() {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const res = await getMe();
            dispatch(setUser(res.user));
            return true
        } catch (error) {
            const errorMessage = error.response?.data?.message;
            dispatch(setError(errorMessage));
            return false
        } finally {
            dispatch(setLoading(false))
        }
    }

    return {
        handleRegister,
        handleLogin,
        handleGetMe
    }
} 
