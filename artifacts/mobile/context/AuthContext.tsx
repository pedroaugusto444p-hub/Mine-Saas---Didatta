import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { supabase } from "@/lib/supabase";
import { api, UsuarioAPI } from "@/lib/api";

export type User = UsuarioAPI;

interface AuthContextType {
  usuario: User | null;
  carregando: boolean;
  onboardingConcluido: boolean;
  precisaDefinirSenha: boolean;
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
  const [precisaDefinirSenha, setPrecisaDefinirSenha] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const onboardingVal = await AsyncStorage.getItem(ONBOARDING_KEY);
        if (onboardingVal === "true") setOnboardingConcluido(true);

        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          // Se a sessão veio de um invite (usuário ainda não tem senha definida)
          const isInvite = session.user.invited_at && !session.user.last_sign_in_at;
          if (isInvite) {
            setPrecisaDefinirSenha(true);
          } else {
            const user = await api.auth.me();
            setUsuario(user);
          }
        }
      } catch {
        // session invalid or expired
      }
      setCarregando(false);
    }
    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        setUsuario(null);
        setPrecisaDefinirSenha(false);
      } else if (event === "PASSWORD_RECOVERY") {
        // Usuário clicou em "redefinir senha" — mantém sem sessão ativa
        setPrecisaDefinirSenha(true);
        setUsuario(null);
      } else if (event === "SIGNED_IN" && session?.user) {
        // Verifica se é um convite (primeiro acesso após pagamento)
        const isInvite = session.user.invited_at && !session.user.last_sign_in_at;
        if (isInvite || precisaDefinirSenha) {
          setPrecisaDefinirSenha(true);
          setUsuario(null);
        } else {
          try {
            const user = await api.auth.me();
            setUsuario(user);
            setPrecisaDefinirSenha(false);
          } catch {}
        }
      } else if (event === "USER_UPDATED" && session?.user) {
        // Senha foi atualizada com sucesso
        setPrecisaDefinirSenha(false);
        try {
          const user = await api.auth.me();
          setUsuario(user);
        } catch {}
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = useCallback(async (email: string, senha: string) => {
    try {
      const { usuario: user } = await api.auth.login(email, senha);
      setUsuario(user);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message || "E-mail ou senha incorretos" };
    }
  }, []);

  const cadastrar = useCallback(async (nome: string, email: string, senha: string) => {
    try {
      const { usuario: user } = await api.auth.register(nome, email, senha);
      setUsuario(user);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message || "Erro ao criar conta" };
    }
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUsuario(null);
    setPrecisaDefinirSenha(false);
  }, []);

  const recuperarSenha = useCallback(async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw new Error(error.message);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message };
    }
  }, []);

  const redefinirSenha = useCallback(async (_email: string, novaSenha: string) => {
    try {
      const { error } = await supabase.auth.updateUser({ password: novaSenha });
      if (error) throw new Error(error.message);
      setPrecisaDefinirSenha(false);
      return { sucesso: true };
    } catch (e: any) {
      return { sucesso: false, erro: e.message };
    }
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
        precisaDefinirSenha,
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
