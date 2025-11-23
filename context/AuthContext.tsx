import React, { createContext, useContext, useState, ReactNode } from 'react';
import { IUser } from '../types';

interface AuthContextType {
  user: IUser | null;
  isLoading: boolean;
  isModalOpen: boolean;
  login: (email: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  openModal: () => void;
  closeModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const login = async (email: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setUser({
      name: email.split('@')[0],
      email: email,
      avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=7c3aed&color=fff`
    });
    setIsLoading(false);
    closeModal();
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    // Simulate Google OAuth Redirect/Popup delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setUser({
      name: 'Dakshinee Guest',
      email: 'guest@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    });
    setIsLoading(false);
    closeModal();
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      isModalOpen, 
      login, 
      loginWithGoogle, 
      logout, 
      openModal, 
      closeModal 
    }}>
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