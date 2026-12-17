import storage from "../../utils/storage";

const USERS_KEY = "users";

export function getUsers() {
    return storage.get(USERS_KEY) || [];
}

export function getUserById(userId) {
    const users = getUsers();

    return users.find(user => user.id === userId) || null;
}

export function getUserByEmail(email) {
    const users = getUsers();

    return users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
    ) || null;
}

function generateId() {
    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, char => {
        const random = Math.random() * 16 | 0;
        const value = char === "x" ? random : (random & 0x3 | 0x8);

        return value.toString(16);
    });
}

export function createUser(userData) {
    const users = getUsers();

    const existingUser = getUserByEmail(userData.email);

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const newUser = {
        id: generateId(),
        ...userData,
        favorites: [],
        watchlist: [],
        watched: []
    };

    storage.set(USERS_KEY, [...users, newUser]);

    return newUser;
}

export function updateUser(userId, updatedData) {
    const users = getUsers();

    const updatedUsers = users.map(user => {
        if (user.id === userId) {
            return {
                ...user,
                ...updatedData
            };
        }

        return user;
    });

    storage.set(USERS_KEY, updatedUsers);

    return getUserById(userId);
}

export function toggleFavorite(userId, media) {
    const user = getUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    const favorites = user.favorites || [];

    const isFavorite = favorites.some(
        item => item.id === media.id && item.type === media.type
    );

    const updatedFavorites = isFavorite
        ? favorites.filter(
            item => !(item.id === media.id && item.type === media.type)
        )
        : [...favorites, media];

    const updatedUser = updateUser(userId, {
        favorites: updatedFavorites
    });

    return {
        user: updatedUser,
        isFavorite: !isFavorite
    };
}