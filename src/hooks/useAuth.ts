import { useState, useEffect, useCallback } from 'react';
import type { User, LoginCredentials, LoginSession, UserFormData } from '@/types/asset';

const AUTH_STORAGE_KEY = 'asset_monitoring_auth';
const USERS_STORAGE_KEY = 'asset_monitoring_users';

// Default admin user
const DEFAULT_ADMIN: User = {
  id: 'admin-001',
  username: 'admin',
  nama: 'Administrator',
  email: 'admin@asset.local',
  role: 'admin',
  isActive: true,
  createdAt: new Date().toISOString(),
};

// Default password (in real app, this should be hashed)
const DEFAULT_PASSWORDS: Record<string, string> = {
  'admin': 'admin123',
};

const PASSWORDS_KEY = 'asset_monitoring_passwords';

export function useAuth() {
  const [session, setSession] = useState<LoginSession | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load session and users from localStorage
  useEffect(() => {
    const storedSession = localStorage.getItem(AUTH_STORAGE_KEY);
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    if (storedSession) {
      try {
        setSession(JSON.parse(storedSession));
      } catch (e) {
        console.error('Error parsing session:', e);
      }
    }

    if (storedUsers) {
      try {
        setUsers(JSON.parse(storedUsers));
      } catch (e) {
        console.error('Error parsing users:', e);
      }
    } else {
      // Initialize with default admin
      setUsers([DEFAULT_ADMIN]);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEFAULT_ADMIN]));
      localStorage.setItem(PASSWORDS_KEY, JSON.stringify(DEFAULT_PASSWORDS));
    }

    setIsLoaded(true);
  }, []);

  // Save users to localStorage
  useEffect(() => {
    if (isLoaded && users.length > 0) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
  }, [users, isLoaded]);

  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  const login = useCallback((credentials: LoginCredentials): boolean => {
    const storedPasswords = localStorage.getItem(PASSWORDS_KEY);
    const passwords: Record<string, string> = storedPasswords 
      ? JSON.parse(storedPasswords) 
      : DEFAULT_PASSWORDS;

    const user = users.find(
      u => u.username === credentials.username && u.isActive
    );

    if (user && passwords[credentials.username] === credentials.password) {
      const newSession: LoginSession = {
        user,
        loginAt: new Date().toISOString(),
      };
      setSession(newSession);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));

      // Update last login
      setUsers(prev =>
        prev.map(u =>
          u.id === user.id ? { ...u, lastLogin: new Date().toISOString() } : u
        )
      );
      return true;
    }
    return false;
  }, [users]);

  const logout = useCallback(() => {
    setSession(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const isAuthenticated = !!session;
  const currentUser = session?.user || null;
  const isAdmin = currentUser?.role === 'admin';

  // User management (admin only)
  const addUser = useCallback((data: UserFormData): User | null => {
    if (!isAdmin) return null;

    const existingUser = users.find(u => u.username === data.username);
    if (existingUser) {
      throw new Error('Username sudah digunakan');
    }

    const newUser: User = {
      id: generateId(),
      username: data.username,
      nama: data.nama,
      email: data.email,
      role: data.role,
      isActive: data.isActive,
      createdAt: new Date().toISOString(),
    };

    // Save password
    const storedPasswords = localStorage.getItem(PASSWORDS_KEY);
    const passwords: Record<string, string> = storedPasswords 
      ? JSON.parse(storedPasswords) 
      : DEFAULT_PASSWORDS;
    
    passwords[data.username] = data.password || 'password123';
    localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));

    setUsers(prev => [...prev, newUser]);
    return newUser;
  }, [isAdmin, users]);

  const updateUser = useCallback((id: string, data: Partial<UserFormData>): boolean => {
    if (!isAdmin && currentUser?.id !== id) return false;

    setUsers(prev =>
      prev.map(user =>
        user.id === id ? { ...user, ...data } : user
      )
    );

    // Update password if provided
    if (data.password) {
      const user = users.find(u => u.id === id);
      if (user) {
        const storedPasswords = localStorage.getItem(PASSWORDS_KEY);
        const passwords: Record<string, string> = storedPasswords 
          ? JSON.parse(storedPasswords) 
          : DEFAULT_PASSWORDS;
        passwords[user.username] = data.password;
        localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
      }
    }

    return true;
  }, [isAdmin, currentUser, users]);

  const deleteUser = useCallback((id: string): boolean => {
    if (!isAdmin) return false;
    if (id === currentUser?.id) return false; // Cannot delete self

    const user = users.find(u => u.id === id);
    if (user) {
      // Remove password
      const storedPasswords = localStorage.getItem(PASSWORDS_KEY);
      const passwords: Record<string, string> = storedPasswords 
        ? JSON.parse(storedPasswords) 
        : DEFAULT_PASSWORDS;
      delete passwords[user.username];
      localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
    }

    setUsers(prev => prev.filter(u => u.id !== id));
    return true;
  }, [isAdmin, currentUser, users]);

  const changePassword = useCallback((oldPassword: string, newPassword: string): boolean => {
    if (!currentUser) return false;

    const storedPasswords = localStorage.getItem(PASSWORDS_KEY);
    const passwords: Record<string, string> = storedPasswords 
      ? JSON.parse(storedPasswords) 
      : DEFAULT_PASSWORDS;

    if (passwords[currentUser.username] !== oldPassword) {
      return false;
    }

    passwords[currentUser.username] = newPassword;
    localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
    return true;
  }, [currentUser]);

  return {
    session,
    users,
    isLoaded,
    isAuthenticated,
    currentUser,
    isAdmin,
    login,
    logout,
    addUser,
    updateUser,
    deleteUser,
    changePassword,
  };
}
