import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type User = {_id: string; name: string; email: string; role: 'user' | 'admin'};
type AuthState = {user: User | null; loading: boolean; isAdmin: boolean; isAuthenticated: boolean; logout: () => void};
const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let current = true;
    fetch('/api/site/session').then(result => result.json())
      .then(data => { if (current) setUser(data.user ? {...data.user,_id:data.user.id} : null); })
      .catch(() => {})
      .finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, []);

  async function logout() {
    const result = await fetch('/api/site/logout',{method:'POST'});
    if (result.ok) setUser(null);
  }
  return <AuthContext.Provider value={{user,loading,isAdmin:user?.role === 'admin',isAuthenticated:!!user,logout}}>
    {children}
  </AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
