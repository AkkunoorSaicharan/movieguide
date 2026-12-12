import { createContext, useContext, useState, useEffect } from 'react';
import { getFromStorage, saveToStorage } from '../utils/storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getFromStorage('msg_current_user', null));

  useEffect(() => {
    saveToStorage('msg_current_user', user);
  }, [user]);

  const register = ({ name, email, password }) => {
    const users = getFromStorage('msg_users', []);
    if (users.some((u) => u.email === email)) {
      return { success: false, message: 'Email is already registered.' };
    }
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // Demo localStorage only
      avatar: '',
      createdAt: new Date().toLocaleDateString(),
    };
    saveToStorage('msg_users', [...users, newUser]);
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    return { success: true };
  };

  const login = (email, password) => {
    const users = getFromStorage('msg_users', []);
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      return { success: false, message: 'Invalid email or password.' };
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    const users = getFromStorage('msg_users', []);
    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, ...updates } : u
    );
    saveToStorage('msg_users', updatedUsers);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);