import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { z } from "zod";
import { Response } from "express";

const router: IRouter = Router();

router.get("/downloads", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { data, error } = await supabase
    .from("downloads")
    .select("material_id, downloaded_at")
    .eq("user_id", req.userId!)
    .order("downloaded_at", { ascending: false });

  if (error) {
    res.status(500).json({ error: "Erro ao buscar downloads" });
    return;
  }

  res.json({ downloads: data ?? [] });
});

router.post("/downloads", authMiddleware, async (req: AuthRequest, res: Response) => {
  const schema = z.object({ materialId: z.string().min(1) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "materialId é obrigatório" });
    return;
  }

  const { materialId } = parsed.data;

  const { error } = await supabase
    .from("downloads")
    .upsert(
      { user_id: req.userId!, material_id: materialId },
      { onConflict: "user_id,material_id" }
    );

  if (error) {
    res.status(500).json({ error: "Erro ao registrar download" });
    return;
  }

  res.status(201).json({ ok: true });
});

export default router;
