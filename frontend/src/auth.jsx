import { createContext, useContext, useEffect, useState } from 'react';
import api, { setAccessToken } from './api/client';
const AuthContext = createContext(null);
export function AuthProvider({ children }) { const [user,setUser]=useState(null); const [loading,setLoading]=useState(true); const establish=d=>{setAccessToken(d.access_token);setUser(d.user)}; useEffect(()=>{api.post('/api/v1/auth/refresh').then(r=>establish(r.data.data)).catch(()=>{}).finally(()=>setLoading(false));},[]); const login=async values=>establish((await api.post('/api/v1/auth/login',values)).data.data); const register=async values=>establish((await api.post('/api/v1/auth/register',values)).data.data); const logout=async()=>{await api.post('/api/v1/auth/logout');setAccessToken(null);setUser(null)}; return <AuthContext.Provider value={{user,loading,login,register,logout}}>{children}</AuthContext.Provider>; }
export const useAuth=()=>useContext(AuthContext);
