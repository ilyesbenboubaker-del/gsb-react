import { createContext, useContext, useState, useEffect } from 'react';
import {
    login as loginApi,
    logout,
    getCurrentUser,
    getAuthToken
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    useEffect(() => {
        const storedUser = getCurrentUser();
        const storedToken = getAuthToken();
        if (storedUser && storedToken) {
            setUser(storedUser);
            setToken(storedToken);
        }
    }, []);

    const loginUser = async (loginInput, password) => {
        const data = await loginApi(loginInput, password);
        if (data.success) {
            setUser(data.user);
            setToken(data.token);
            return true;
        }
        return false;
    };

    const logoutUser = () => {
        logout();
        setUser(null);
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loginUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}