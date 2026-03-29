import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Material, materiais as initialData } from "@/data/materiais";
import { api } from "@/lib/api";
import { supabase } from "@/lib/supabase";

interface MaterialsContextType {
  materiais: Material[];
  savedMateriais: Material[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

const MaterialsContext = createContext<MaterialsContextType | null>(null);

export function MaterialsProvider({ children }: { children: React.ReactNode }) {
  const [materiais, setMateriais] = useState<Material[]>(initialData);

  useEffect(() => {
    async function loadSavedIds() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        const { savedIds } = await api.materiais.getSalvos();
        setMateriais((prev) =>
          prev.map((m) => ({ ...m, salvo: savedIds.includes(m.id) }))
        );
      } catch {}
    }
    loadSavedIds();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") loadSavedIds();
      if (event === "SIGNED_OUT") {
        setMateriais((prev) => prev.map((m) => ({ ...m, salvo: false })));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const toggleSave = useCallback(async (id: string) => {
    const atual = materiais.find((m) => m.id === id);
    const novoEstado = !(atual?.salvo ?? false);

    setMateriais((prev) =>
      prev.map((m) => (m.id === id ? { ...m, salvo: novoEstado } : m))
    );

    try {
      if (novoEstado) {
        await api.materiais.salvar(id);
      } else {
        await api.materiais.remover(id);
      }
    } catch {
      setMateriais((prev) =>
        prev.map((m) => (m.id === id ? { ...m, salvo: !novoEstado } : m))
      );
    }
  }, [materiais]);

  const isSaved = useCallback(
    (id: string) => materiais.find((m) => m.id === id)?.salvo ?? false,
    [materiais]
  );

  const savedMateriais = materiais.filter((m) => m.salvo);

  return (
    <MaterialsContext.Provider
      value={{ materiais, savedMateriais, toggleSave, isSaved }}
    >
      {children}
    </MaterialsContext.Provider>
  );
}

export function useMaterials() {
  const ctx = useContext(MaterialsContext);
  if (!ctx) throw new Error("useMaterials must be used within MaterialsProvider");
  return ctx;
}
