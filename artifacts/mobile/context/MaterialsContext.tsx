import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Material, materiais as initialData } from "@/data/materiais";

interface MaterialsContextType {
  materiais: Material[];
  savedMateriais: Material[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

const MaterialsContext = createContext<MaterialsContextType | null>(null);

const STORAGE_KEY = "edu_bncc_saved_ids";

export function MaterialsProvider({ children }: { children: React.ReactNode }) {
  const [materiais, setMateriais] = useState<Material[]>(initialData);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      if (json) {
        const savedIds: string[] = JSON.parse(json);
        setMateriais((prev) =>
          prev.map((m) => ({ ...m, salvo: savedIds.includes(m.id) }))
        );
      }
    });
  }, []);

  const toggleSave = useCallback((id: string) => {
    setMateriais((prev) => {
      const updated = prev.map((m) =>
        m.id === id ? { ...m, salvo: !m.salvo } : m
      );
      const savedIds = updated.filter((m) => m.salvo).map((m) => m.id);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
      return updated;
    });
  }, []);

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
