-- =====================================================
-- MIGRAÇÃO: Configurar Supabase Auth + RLS
-- Execute este SQL no Supabase Dashboard → SQL Editor
-- =====================================================

-- 1. Criar tabela de perfis ligada ao auth.users
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT NOT NULL DEFAULT '',
  plano TEXT NOT NULL DEFAULT 'gratuito',
  data_cadastro TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Habilitar RLS em profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuário lê próprio perfil"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Usuário atualiza próprio perfil"
  ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Usuário insere próprio perfil"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- 3. Trigger: cria perfil automaticamente ao registrar
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, nome, plano)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)),
    'gratuito'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 4. Recriar saved_materials com UUID (compatível com auth.users)
DROP TABLE IF EXISTS saved_materials;
CREATE TABLE saved_materials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  material_id TEXT NOT NULL,
  saved_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, material_id)
);

ALTER TABLE saved_materials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuário gerencia próprios materiais salvos"
  ON saved_materials FOR ALL USING (auth.uid() = user_id);

-- 5. Recriar downloads com UUID (compatível com auth.users)
DROP TABLE IF EXISTS downloads;
CREATE TABLE downloads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  material_id TEXT NOT NULL,
  downloaded_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuário gerencia próprios downloads"
  ON downloads FOR ALL USING (auth.uid() = user_id);
