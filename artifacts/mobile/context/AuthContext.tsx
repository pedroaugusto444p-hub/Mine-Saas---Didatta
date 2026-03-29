import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface User {
  id: string;
  nome: string;
  email: string;
  senha: string;
  dataCadastro: string;
  plano: "gratuito" | "premium";
}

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

const KEYS = {
  usuarios: "@edubncc:usuarios",
  sessao: "@edubncc:sessao",
  onboarding: "@edubncc:onboarding",
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [onboardingConcluido, setOnboardingConcluido] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const [sessaoJson, onboardingVal] = await Promise.all([
          AsyncStorage.getItem(KEYS.sessao),
          AsyncStorage.getItem(KEYS.onboarding),
        ]);
        if (sessaoJson) setUsuario(JSON.parse(sessaoJson));
        if (onboardingVal === "true") setOnboardingConcluido(true);
      } catch {}
      setCarregando(false);
    }
    init();
  }, []);

  const getUsuarios = async (): Promise<User[]> => {
    const json = await AsyncStorage.getItem(KEYS.usuarios);
    return json ? JSON.parse(json) : [];
  };

  const saveUsuarios = async (lista: User[]) => {
    await AsyncStorage.setItem(KEYS.usuarios, JSON.stringify(lista));
  };

  const login = useCallback(async (email: string, senha: string) => {
    const lista = await getUsuarios();
    const user = lista.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
    );
    if (!user) return { sucesso: false, erro: "E-mail ou senha incorretos" };
    await AsyncStorage.setItem(KEYS.sessao, JSON.stringify(user));
    setUsuario(user);
    return { sucesso: true };
  }, []);

  const cadastrar = useCallback(async (nome: string, email: string, senha: string) => {
    const lista = await getUsuarios();
    const existe = lista.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existe) return { sucesso: false, erro: "E-mail já cadastrado. Faça login." };
    const novoUser: User = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      nome,
      email,
      senha,
      dataCadastro: new Date().toISOString(),
      plano: "gratuito",
    };
    await saveUsuarios([...lista, novoUser]);
    await AsyncStorage.setItem(KEYS.sessao, JSON.stringify(novoUser));
    setUsuario(novoUser);
    return { sucesso: true };
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(KEYS.sessao);
    setUsuario(null);
  }, []);

  const recuperarSenha = useCallback(async (email: string) => {
    const lista = await getUsuarios();
    const existe = lista.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!existe) return { sucesso: false, erro: "E-mail não encontrado" };
    return { sucesso: true };
  }, []);

  const redefinirSenha = useCallback(async (email: string, novaSenha: string) => {
    const lista = await getUsuarios();
    const idx = lista.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) return { sucesso: false, erro: "Usuário não encontrado" };
    lista[idx] = { ...lista[idx], senha: novaSenha };
    await saveUsuarios(lista);
    return { sucesso: true };
  }, []);

  const concluirOnboarding = useCallback(async () => {
    await AsyncStorage.setItem(KEYS.onboarding, "true");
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
