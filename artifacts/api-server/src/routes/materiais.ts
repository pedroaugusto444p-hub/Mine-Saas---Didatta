import { Router, type IRouter } from "express";
import { supabase } from "../lib/supabase.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { z } from "zod";
import { Response } from "express";

const router: IRouter = Router();

router.get("/materiais/salvos", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { data, error } = await supabase
    .from("saved_materials")
    .select("material_id")
    .eq("user_id", req.userId!);

  if (error) {
    res.status(500).json({ error: "Erro ao buscar materiais salvos" });
    return;
  }

  const ids = (data ?? []).map((r) => r.material_id);
  res.json({ savedIds: ids });
});

router.post("/materiais/salvos", authMiddleware, async (req: AuthRequest, res: Response) => {
  const schema = z.object({ materialId: z.string().min(1) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "materialId é obrigatório" });
    return;
  }

  const { materialId } = parsed.data;

  const { error } = await supabase
    .from("saved_materials")
    .upsert({ user_id: req.userId!, material_id: materialId }, { onConflict: "user_id,material_id" });

  if (error) {
    res.status(500).json({ error: "Erro ao salvar material" });
    return;
  }

  res.status(201).json({ ok: true });
});

router.delete("/materiais/salvos/:materialId", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { materialId } = req.params;

  const { error } = await supabase
    .from("saved_materials")
    .delete()
    .eq("user_id", req.userId!)
    .eq("material_id", materialId);

  if (error) {
    res.status(500).json({ error: "Erro ao remover material" });
    return;
  }

  res.json({ ok: true });
});

export default router;
