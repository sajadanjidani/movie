import { createContext, useContext, useState } from "react";
import storage from "../utils/storage";

import {
    toggleFavorite,
    getUserById,
    updateUser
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
    function toggleUserFavorite(media) {
        if (!currentUser) {
            throw new Error("Please login to manage your favorites");
        }

        const result = toggleFavorite(currentUser.id, media);

        setFavorites(result.user.favorites || []);

        return result;
    }

    // update profile
    function updateProfile(userId, updatedData) {
        const updatedUser = updateUser(userId, updatedData);

        const updatedCurrentUser = {
            id: updatedUser.id,
            username: updatedUser.username,
            email: updatedUser.email
        };

        setCurrentUser(updatedCurrentUser);

        storage.set("currentUser", updatedCurrentUser);

        return updatedCurrentUser;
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
                toggleUserFavorite,
                updateProfile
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