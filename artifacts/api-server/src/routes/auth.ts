import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import { supabase } from "../lib/supabase.js";
import { generateToken, authMiddleware, AuthRequest } from "../middleware/auth.js";
import { z } from "zod";
import { Response } from "express";

const router: IRouter = Router();

const registerSchema = z.object({
  nome: z.string().min(2, "Nome deve ter ao menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  senha: z.string().min(6, "Senha deve ter ao menos 6 caracteres"),
});

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  senha: z.string().min(1, "Senha é obrigatória"),
});

router.post("/auth/register", async (req, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.errors[0].message });
    return;
  }

  const { nome, email, senha } = parsed.data;

  const { data: existing } = await supabase
    .from("users")
    .select("id")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (existing) {
    res.status(409).json({ error: "Este e-mail já está cadastrado" });
    return;
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const { data: user, error } = await supabase
    .from("users")
    .insert({
      id,
      nome,
      email: email.toLowerCase(),
      senha: senhaHash,
      plano: "gratuito",
    })
    .select("id, nome, email, plano, data_cadastro")
    .single();

  if (error || !user) {
    res.status(500).json({ error: "Erro ao criar conta. Tente novamente." });
    return;
  }

  const token = generateToken(user.id);

  res.status(201).json({
    token,
    usuario: {
      id: user.id,
      nome: user.nome,
      email: user.email,
      plano: user.plano,
      dataCadastro: user.data_cadastro,
    },
  });
});

router.post("/auth/login", async (req, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.errors[0].message });
    return;
  }

  const { email, senha } = parsed.data;

  const { data: user } = await supabase
    .from("users")
    .select("id, nome, email, senha, plano, data_cadastro")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (!user) {
    res.status(401).json({ error: "E-mail ou senha incorretos" });
    return;
  }

  const senhaValida = await bcrypt.compare(senha, user.senha);
  if (!senhaValida) {
    res.status(401).json({ error: "E-mail ou senha incorretos" });
    return;
  }

  const token = generateToken(user.id);

  res.json({
    token,
    usuario: {
      id: user.id,
      nome: user.nome,
      email: user.email,
      plano: user.plano,
      dataCadastro: user.data_cadastro,
    },
  });
});

router.get("/auth/me", authMiddleware, async (req: AuthRequest, res: Response) => {
  const { data: user } = await supabase
    .from("users")
    .select("id, nome, email, plano, data_cadastro")
    .eq("id", req.userId!)
    .maybeSingle();

  if (!user) {
    res.status(404).json({ error: "Usuário não encontrado" });
    return;
  }

  res.json({
    id: user.id,
    nome: user.nome,
    email: user.email,
    plano: user.plano,
    dataCadastro: user.data_cadastro,
  });
});

export default router;
