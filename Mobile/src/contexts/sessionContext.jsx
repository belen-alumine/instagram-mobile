import { createContext, useState, useContext, useEffect } from 'react';
import storageService from '../services/storageService.jsx';
import { registerRequest, loginRequest, getCurrentUser } from '../services/apiService.jsx';

const SessionContext = createContext();

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const setCurrentUser = async () => {
    const { timeline, ...sessionUser } = await getCurrentUser();
    setUser(sessionUser);
  };

  const loadUser = async () => {
    try {
      const token = await storageService.getToken();
      if (!token) {
        setUser(null);
        setLoadingUser(false);
        return;
      }
      await setCurrentUser();
    } catch {
      await storageService.removeToken();
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const register = async (formData) => {
    const responseData = await registerRequest(formData);
    await storageService.setToken(responseData.token);
    try {
      await setCurrentUser();
    } catch {
      await storageService.removeToken();
      setUser(null);
      throw new Error("No se pudo registrar el usuario.");
    }
  };

  const login = async (formData) => {
    const responseData = await loginRequest(formData);
    await storageService.setToken(responseData.token);
    try {
      await setCurrentUser();
    } catch {
      await storageService.removeToken();
      setUser(null);
      throw new Error("No se pudo iniciar sesión.");
    }
  };

  const logout = async () => {
    setUser(null);
    await storageService.removeToken();
  };

  const refreshUser = setCurrentUser;

  return (
    <SessionContext.Provider value={{ user, register, login, logout, loadingUser, refreshUser }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);