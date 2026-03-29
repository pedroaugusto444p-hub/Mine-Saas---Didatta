import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { savedMaterialsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { z } from "zod";
import { Response } from "express";

const router: IRouter = Router();

router.get("/materiais/salvos", authMiddleware, async (req: AuthRequest, res: Response) => {
  const rows = await db
    .select()
    .from(savedMaterialsTable)
    .where(eq(savedMaterialsTable.userId, req.userId!));

  const ids = rows.map((r) => r.materialId);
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

  await db
    .insert(savedMaterialsTable)
    .values({ userId: req.userId!, materialId })
    .onConflictDoNothing();

  res.status(201).json({ ok: true });
});

router.delete("/materiais/salvos/:materialId", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { materialId } = req.params;

  await db
    .delete(savedMaterialsTable)
    .where(
      and(
        eq(savedMaterialsTable.userId, req.userId!),
        eq(savedMaterialsTable.materialId, materialId),
      ),
    );

  res.json({ ok: true });
});

export default router;
