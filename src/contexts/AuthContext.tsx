import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { sampleUsers } from '@/data/sampleData';
import CryptoJS from 'crypto-js';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  login: (aadhaar: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'password'> & { password: string }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hash password using SHA256
const hashPassword = (password: string): string => {
  return CryptoJS.SHA256(password).toString();
};

// Validate Aadhaar number (12 digits)
const isValidAadhaar = (aadhaar: string): boolean => {
  return /^\d{12}$/.test(aadhaar);
};

// Validate phone number (10 digits)
const isValidPhone = (phone: string): boolean => {
  return /^\d{10}$/.test(phone.replace(/[^\d]/g, ''));
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(sampleUsers);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }

    // Load users from localStorage or use sample data
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      try {
        setUsers(JSON.parse(storedUsers));
      } catch (error) {
        localStorage.setItem('users', JSON.stringify(sampleUsers));
      }
    } else {
      localStorage.setItem('users', JSON.stringify(sampleUsers));
    }
  }, []);

  const login = async (aadhaar: string, password: string): Promise<boolean> => {
    if (!isValidAadhaar(aadhaar)) {
      toast({
        title: "Invalid Aadhaar",
        description: "Please enter a valid 12-digit Aadhaar number",
        variant: "destructive"
      });
      return false;
    }

    const hashedPassword = hashPassword(password);
    const foundUser = users.find(u => u.aadhaar === aadhaar && u.password === hashedPassword);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      toast({
        title: "Login Successful",
        description: `Welcome back, ${foundUser.name}!`
      });
      return true;
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid Aadhaar number or password",
        variant: "destructive"
      });
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id' | 'password'> & { password: string }): Promise<boolean> => {
    // Validation
    if (!isValidAadhaar(userData.aadhaar)) {
      toast({
        title: "Invalid Aadhaar",
        description: "Please enter a valid 12-digit Aadhaar number",
        variant: "destructive"
      });
      return false;
    }

    if (!isValidPhone(userData.phone)) {
      toast({
        title: "Invalid Phone",
        description: "Please enter a valid 10-digit phone number",
        variant: "destructive"
      });
      return false;
    }

    // Check if user already exists
    if (users.some(u => u.aadhaar === userData.aadhaar)) {
      toast({
        title: "User Already Exists",
        description: "A user with this Aadhaar number already exists",
        variant: "destructive"
      });
      return false;
    }

    // Create new user
    const newUser: User = {
      ...userData,
      id: `user_${Date.now()}`,
      password: hashPassword(userData.password),
      smsNotifications: true
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    toast({
      title: "Registration Successful",
      description: `Welcome, ${newUser.name}! Your account has been created.`
    });

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out"
    });
  };

  const updateProfile = (userData: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...userData };
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    
    setUser(updatedUser);
    setUsers(updatedUsers);
    
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated"
    });
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};