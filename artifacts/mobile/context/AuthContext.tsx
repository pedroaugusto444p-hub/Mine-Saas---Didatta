import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api, saveToken, removeToken, getToken, UsuarioAPI } from "@/lib/api";

export type User = UsuarioAPI;

interface AuthContextType {
  usuario: User | null;
  carregando: boolean;
  onboardingConcluido: boolean;
  login: (email: string, senha: string) => Promise<{ sucesso: boolean; erro?: string }>;
  cadastrar: (nome: string, email: string, senha: string) => Promise<{ sucesso: boolean; erro?: string }>;
  logout: () => Promise<void>;
  recuperarSenha: (email: string) => Promise<{ sucesso: boolean; erro?: string }>;
  redefinirSenha: (email: string, novaSenha: string) => Promise<{ sucesso: boolean; erro?: string }>;
  concluirOnboarding: () => Promise<void>;
}

const ONBOARDING_KEY = "@edubncc:onboarding";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [onboardingConcluido, setOnboardingConcluido] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const [token, onboardingVal] = await Promise.all([
          getToken(),
          AsyncStorage.getItem(ONBOARDING_KEY),
        ]);
        if (token) {
          const user = await api.auth.me();
          setUsuario(user);
        }
        if (onboardingVal === "true") setOnboardingConcluido(true);
      } catch {
        await removeToken();
      }
      setCarregando(false);
    }
    init();
  }, []);

  const login = useCallback(async (email: string, senha: string) => {
    try {
      const { token, usuario: user } = await api.auth.login(email, senha);
      await saveToken(token);
      setUsuario(user);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message || "E-mail ou senha incorretos" };
    }
  }, []);

  const cadastrar = useCallback(async (nome: string, email: string, senha: string) => {
    try {
      const { token, usuario: user } = await api.auth.register(nome, email, senha);
      await saveToken(token);
      setUsuario(user);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message || "Erro ao criar conta" };
    }
  }, []);

  const logout = useCallback(async () => {
    await removeToken();
    setUsuario(null);
  }, []);

  const recuperarSenha = useCallback(async (email: string) => {
    return { sucesso: true };
  }, []);

  const redefinirSenha = useCallback(async (_email: string, _novaSenha: string) => {
    return { sucesso: true };
  }, []);

  const concluirOnboarding = useCallback(async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    setOnboardingConcluido(true);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        usuario,
        carregando,
        onboardingConcluido,
        login,
        cadastrar,
        logout,
        recuperarSenha,
        redefinirSenha,
        concluirOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
