-- Laudo Médico — tabela no Supabase (mesmo padrão de public.atestados)
-- Execute no SQL Editor do projeto: https://supabase.com/dashboard

create extension if not exists "pgcrypto";

create table if not exists public.laudos (
  id uuid primary key default gen_random_uuid(),
  protocolo text not null unique,

  -- Identificação do emitente
  emitente_crm text not null,
  emitente_nome text not null,
  emitente_endereco text,
  emitente_telefone text,

  -- Paciente
  paciente_nome text not null,

  -- Corpo do laudo
  tipo_laudo text not null,
  texto_laudo text not null,

  -- Validação
  data_geracao text not null,
  codigo_validacao text not null,

  created_at timestamptz not null default now()
);

create index if not exists laudos_protocolo_idx on public.laudos (protocolo);
create index if not exists laudos_created_at_idx on public.laudos (created_at desc);

alter table public.laudos enable row level security;

-- Políticas abertas para MVP (mesmo padrão dos atestados)
drop policy if exists "Permitir insert anon laudos" on public.laudos;
create policy "Permitir insert anon laudos"
  on public.laudos for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Permitir select anon laudos" on public.laudos;
create policy "Permitir select anon laudos"
  on public.laudos for select
  to anon, authenticated
  using (true);
