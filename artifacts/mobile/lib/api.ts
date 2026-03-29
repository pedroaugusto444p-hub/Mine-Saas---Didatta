import { supabase } from "./supabase";

export interface UsuarioAPI {
  id: string;
  nome: string;
  email: string;
  plano: "gratuito" | "premium";
  dataCadastro: string;
}

export async function getToken(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

export async function saveToken(_token: string): Promise<void> {
  // Session is managed automatically by Supabase
}

export async function removeToken(): Promise<void> {
  await supabase.auth.signOut();
}

export const api = {
  auth: {
    register: async (nome: string, email: string, senha: string) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: { data: { nome } },
      });
      if (error) throw new Error(error.message);
      if (!data.user) throw new Error("Erro ao criar conta");

      await new Promise((r) => setTimeout(r, 600));

      const usuario: UsuarioAPI = {
        id: data.user.id,
        nome,
        email,
        plano: "gratuito",
        dataCadastro: data.user.created_at,
      };
      return { token: data.session?.access_token ?? "", usuario };
    },

    login: async (email: string, senha: string) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });
      if (error) throw new Error("E-mail ou senha incorretos");

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      const usuario: UsuarioAPI = {
        id: data.user.id,
        nome: profile?.nome ?? email.split("@")[0],
        email: data.user.email!,
        plano: profile?.plano ?? "gratuito",
        dataCadastro: data.user.created_at,
      };
      return { token: data.session.access_token, usuario };
    },

    me: async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error || !user) throw new Error("Não autenticado");

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      return {
        id: user.id,
        nome: profile?.nome ?? user.email!.split("@")[0],
        email: user.email!,
        plano: profile?.plano ?? "gratuito",
        dataCadastro: user.created_at,
      } as UsuarioAPI;
    },
  },

  materiais: {
    getSalvos: async () => {
      const { data, error } = await supabase
        .from("saved_materials")
        .select("material_id");
      if (error) throw new Error(error.message);
      return { savedIds: (data ?? []).map((r) => r.material_id) };
    },

    salvar: async (materialId: string) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { error } = await supabase
        .from("saved_materials")
        .upsert(
          { user_id: user!.id, material_id: materialId },
          { onConflict: "user_id,material_id" }
        );
      if (error) throw new Error(error.message);
      return { ok: true };
    },

    remover: async (materialId: string) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { error } = await supabase
        .from("saved_materials")
        .delete()
        .eq("user_id", user!.id)
        .eq("material_id", materialId);
      if (error) throw new Error(error.message);
      return { ok: true };
    },
  },

  downloads: {
    getDownloads: async () => {
      const { data, error } = await supabase
        .from("downloads")
        .select("material_id, downloaded_at");
      if (error) throw new Error(error.message);
      return { downloads: data ?? [] };
    },

    registrar: async (materialId: string) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { error } = await supabase
        .from("downloads")
        .insert({ user_id: user!.id, material_id: materialId });
      if (error) throw new Error(error.message);
      return { ok: true };
    },
  },
};
