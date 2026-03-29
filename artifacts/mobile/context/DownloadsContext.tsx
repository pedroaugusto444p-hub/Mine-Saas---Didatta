import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api, getToken } from "@/lib/api";

interface DownloadsContextType {
  downloadedIds: string[];
  totalDownloads: number;
  registrarDownload: (materialId: string) => Promise<void>;
  isDownloaded: (materialId: string) => boolean;
}

const DownloadsContext = createContext<DownloadsContextType | null>(null);

export function DownloadsProvider({ children }: { children: React.ReactNode }) {
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  useEffect(() => {
    async function loadDownloads() {
      try {
        const token = await getToken();
        if (!token) return;
        const { downloads } = await api.downloads.getDownloads();
        setDownloadedIds(downloads.map((d) => d.material_id));
      } catch {}
    }
    loadDownloads();
  }, []);

  const registrarDownload = useCallback(async (materialId: string) => {
    try {
      await api.downloads.registrar(materialId);
      setDownloadedIds((prev) =>
        prev.includes(materialId) ? prev : [...prev, materialId]
      );
    } catch {}
  }, []);

  const isDownloaded = useCallback(
    (materialId: string) => downloadedIds.includes(materialId),
    [downloadedIds]
  );

  return (
    <DownloadsContext.Provider
      value={{
        downloadedIds,
        totalDownloads: downloadedIds.length,
        registrarDownload,
        isDownloaded,
      }}
    >
      {children}
    </DownloadsContext.Provider>
  );
}

export function useDownloads() {
  const ctx = useContext(DownloadsContext);
  if (!ctx) throw new Error("useDownloads must be used within DownloadsProvider");
  return ctx;
}
