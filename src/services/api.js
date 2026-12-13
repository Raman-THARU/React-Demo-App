const API_URL = 'https://jsonplaceholder.typicode.com'

// Fetch all users

export const getUsers = async () => {
    const response = await fetch(`${API_URL}/users`);

    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }
    return response.json();
};

// fetch one user by ID

export const getUserById = async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`);

    if (!response.ok) {
        throw new Error('Failed to fetch user details');
    }

    return response.json();
};