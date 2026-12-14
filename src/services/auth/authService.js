import storage from "../../utils/storage";
import { createUser, getUserByEmail } from "./userService";

const CURRENT_USER_KEY = "currentUser";

export function registerUser(userData) {
    const normalizedEmail = userData.email.trim().toLowerCase();

    const newUser = createUser({
        ...userData,
        email: normalizedEmail
    });

    const currentUser = {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email
    };

    storage.set(CURRENT_USER_KEY, currentUser);

    return currentUser;
}

export function loginUser(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    const user = getUserByEmail(normalizedEmail);

    if (!user) {
        throw new Error("User not found");
    }

    if (user.password !== password) {
        throw new Error("Incorrect password");
    }

    const currentUser = {
        id: user.id,
        username: user.username,
        email: user.email
    };

    storage.set(CURRENT_USER_KEY, currentUser);

    return currentUser;
}

export function logoutUser() {
    storage.remove(CURRENT_USER_KEY);
}

// Get current user
export function getCurrentUser() {
    return storage.get(CURRENT_USER_KEY);
}