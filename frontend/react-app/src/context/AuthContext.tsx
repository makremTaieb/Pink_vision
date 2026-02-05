import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, LoginRequest, AuthResponse, RegisterRequest } from '../types';
import apiClient from '../services/apiClient';

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (data: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (data: LoginRequest) => {
        // DEMO MODE: Mock login for demonstration purposes
        if (data.email === 'doctor@example.com' && data.password === 'password123') {
            const mockUser: User = {
                id: '1',
                email: 'doctor@example.com',
                fullName: 'Dr. Jean Dupont',
                role: 'Doctor'
            };
            const mockToken = 'mock-jwt-token-doctor';

            localStorage.setItem('token', mockToken);
            localStorage.setItem('user', JSON.stringify(mockUser));
            setToken(mockToken);
            setUser(mockUser);
            return;
        }

        if (data.email === 'patient@example.com' && data.password === 'password123') {
            const mockUser: User = {
                id: '2',
                email: 'patient@example.com',
                fullName: 'Marie Curie',
                role: 'Patient'
            };
            const mockToken = 'mock-jwt-token-patient';

            localStorage.setItem('token', mockToken);
            localStorage.setItem('user', JSON.stringify(mockUser));
            setToken(mockToken);
            setUser(mockUser);
            return;
        }

        try {
            const response = await apiClient.post<AuthResponse>('/auth/login', data);
            const { token, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setToken(token);
            setUser(user);
        } catch (error) {
            console.error("Login failed", error);
            throw error;
        }
    };

    const register = async (data: RegisterRequest) => {
        try {
            const response = await apiClient.post<AuthResponse>('/auth/register', data);
            const { token, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setToken(token);
            setUser(user);
        } catch (error) {
            console.error("Registration failed", error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
