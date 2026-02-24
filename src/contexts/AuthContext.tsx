import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            if (token) {
                if (token === 'mock-admin-token') {
                    const savedUser = localStorage.getItem('user');
                    if (savedUser) {
                        setUser(JSON.parse(savedUser));
                    } else {
                        setUser({
                            _id: 'admin-hardcoded',
                            name: 'Super Admin',
                            email: 'admin@gmail.com',
                            role: 'admin'
                        });
                    }
                } else {
                    try {
                        // Verify token and get user data
                        const response = await api.get('/auth/me');
                        if (response.data.success) {
                            setUser(response.data.data);
                        } else {
                            logout();
                        }
                    } catch (error) {
                        logout();
                    }
                }
            }
            setLoading(false);
        };

        initAuth();
    }, [token]);

    const login = async (email: string, password: string) => {
        // Special case for hardcoded admin
        if (email === 'admin@gmail.com' && password === '123456') {
            const adminUser: User = {
                _id: 'admin-hardcoded',
                name: 'Super Admin',
                email: 'admin@gmail.com',
                role: 'admin'
            };
            const mockToken = 'mock-admin-token';
            setUser(adminUser);
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            localStorage.setItem('user', JSON.stringify(adminUser));
            return;
        }

        try {
            const response = await api.post('/auth/login', { email, password });
            if (response.data.success) {
                const { token: newToken } = response.data;
                localStorage.setItem('token', newToken);
                setToken(newToken);

                // Fetch user data after login
                const userRes = await api.get('/auth/me', {
                    headers: { Authorization: `Bearer ${newToken}` }
                });
                if (userRes.data.success) {
                    setUser(userRes.data.data);
                    localStorage.setItem('user', JSON.stringify(userRes.data.data));
                }
            }
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Login failed');
        }
    };

    const register = async (name: string, email: string, password: string) => {
        try {
            const response = await api.post('/auth/register', { name, email, password, role: 'user' });
            if (response.data.success) {
                const { token: newToken } = response.data;
                localStorage.setItem('token', newToken);
                setToken(newToken);
            }
        } catch (error: any) {
            throw new Error(error.response?.data?.error || 'Registration failed');
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!token,
                isAdmin: user?.role === 'admin',
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
