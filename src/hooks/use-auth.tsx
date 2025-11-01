"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/lib/types";
import { users } from "@/lib/data";
import { useToast } from "./use-toast";


type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Tenta carregar o usuário do localStorage ao iniciar
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(null);
    } finally {
        setIsLoading(false);
    }
  }, []);

  const login = (email: string, pass: string) => {
    const foundUser = users.find(u => u.email === email && u.senha === pass);
    
    if (foundUser) {
      localStorage.setItem('user', JSON.stringify(foundUser));
      setUser(foundUser);
      router.push("/"); // Redireciona para a home após o login
    } else {
        toast({
            variant: "destructive",
            title: "Erro de Login",
            description: "Email ou senha incorretos.",
        });
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    router.push("/"); // Redireciona para a home após o logout
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
