import { createContext, useContext, useState } from "react";

import {
    toggleFavorite,
    getUserById
} from "../services/auth/userService";

import {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser
} from "../services/auth/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

    const [favorites, setFavorites] = useState(() => {
        const user = getCurrentUser();

        if (!user) return [];

        return getUserById(user.id)?.favorites || [];
    });

    // Register
    function register(userData) {
        const user = registerUser(userData);

        setCurrentUser(user);
        setFavorites([]);

        return user;
    }

    // Login
    function login(email, password) {
        const user = loginUser(email, password);

        setCurrentUser(user);
        setFavorites(getUserById(user.id)?.favorites || []);

        return user;
    }

    // Logout
    function logout() {
        logoutUser();

        setCurrentUser(null);
        setFavorites([]);
    }

    // Toggle Favorite
    function toggleUserFavorite(movieId) {
        if (!currentUser) {
            throw new Error("Please login to manage your favorites");
        }

        const result = toggleFavorite(currentUser.id, movieId);

        setFavorites(result.user.favorites || []);

        return result;
    }

    const isLoggedIn = Boolean(currentUser);

    return (
        <AuthContext.Provider
            value={{
                currentUser,
                isLoggedIn,
                favorites,
                register,
                login,
                logout,
                toggleUserFavorite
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