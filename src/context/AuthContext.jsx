import { createContext, useContext, useState } from "react";

import {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser
} from "../services/auth/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

    // Register
    function register(userData) {
        const user = registerUser(userData);

        setCurrentUser(user);

        return user;
    }

    // Login
    function login(email, password) {
        const user = loginUser(email, password);

        setCurrentUser(user);

        return user;
    }

    // Logout
    function logout() {
        logoutUser();

        setCurrentUser(null);
    }

    const isLoggedIn = Boolean(currentUser);

    return (
        <AuthContext.Provider
            value={{
                currentUser,
                isLoggedIn,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}