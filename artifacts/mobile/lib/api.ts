import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "@edubncc:token";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  `https://${process.env.EXPO_PUBLIC_DOMAIN}/api`;

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function saveToken(token: string): Promise<void> {
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function removeToken(): Promise<void> {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Erro inesperado");
  }
  return data as T;
}

export interface UsuarioAPI {
  id: string;
  nome: string;
  email: string;
  plano: "gratuito" | "premium";
  dataCadastro: string;
}

interface AuthResponse {
  token: string;
  usuario: UsuarioAPI;
}

export const api = {
  auth: {
    register: (nome: string, email: string, senha: string) =>
      request<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ nome, email, senha }),
      }),

    login: (email: string, senha: string) =>
      request<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha }),
      }),

    me: () => request<UsuarioAPI>("/auth/me"),
  },

  materiais: {
    getSalvos: () =>
      request<{ savedIds: string[] }>("/materiais/salvos"),

    salvar: (materialId: string) =>
      request<{ ok: boolean }>("/materiais/salvos", {
        method: "POST",
        body: JSON.stringify({ materialId }),
      }),

    remover: (materialId: string) =>
      request<{ ok: boolean }>(`/materiais/salvos/${materialId}`, {
        method: "DELETE",
      }),
  },

  downloads: {
    getDownloads: () =>
      request<{ downloads: { material_id: string; downloaded_at: string }[] }>("/downloads"),

    registrar: (materialId: string) =>
      request<{ ok: boolean }>("/downloads", {
        method: "POST",
        body: JSON.stringify({ materialId }),
      }),
  },
};
