import { createContext, useContext, useState } from "react";

// Create Context
const AuthContext = createContext(null);

// Provider Component
export function AuthProvider({ children }) {
    const [phone, setPhone] = useState (
        () => localStorage.getItem('authPhone') || ''
    );

    const isAuthenticated = Boolean(phone);

    // Login Function
    const login = (phoneNumber) => {
        localStorage.setItem('authPhone', phoneNumber);
        setPhone(phoneNumber);
    };

    // Logout Function 
    const logout = () => {
        localStorage.removeItem('authPhone');
        setPhone('');
    };

    return (
        <AuthContext.Provider 
        value={{
            isAuthenticated,
            phone,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook

export function useAuth(){
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
}