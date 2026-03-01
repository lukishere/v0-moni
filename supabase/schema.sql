-- ============================================================
-- VANGUARD MONITORING — Supabase Multi-Tenant Schema
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── Workspaces ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS workspaces (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  slug        TEXT UNIQUE NOT NULL,
  plan        TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'enterprise')),
  logo_url    TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS workspaces_slug_idx ON workspaces (slug);

-- ── N8N Instances (one workspace → many instances) ─────────
CREATE TABLE IF NOT EXISTS n8n_instances (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  url           TEXT NOT NULL,
  -- api_key is stored encrypted (use Vault or pgcrypto in prod)
  api_key_enc   TEXT NOT NULL,
  is_active     BOOLEAN DEFAULT true,
  last_synced   TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS n8n_instances_workspace_idx ON n8n_instances (workspace_id);

-- ── Workspace Members ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS workspace_members (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL,   -- auth.users.id from Supabase Auth
  role          TEXT DEFAULT 'viewer' CHECK (role IN ('owner', 'admin', 'editor', 'viewer')),
  invited_by    UUID,
  joined_at     TIMESTAMPTZ DEFAULT now(),
  UNIQUE (workspace_id, user_id)
);

CREATE INDEX IF NOT EXISTS workspace_members_user_idx ON workspace_members (user_id);

-- ── Workflow Cache (optional, for faster dashboard loads) ──
CREATE TABLE IF NOT EXISTS workflow_cache (
  id            TEXT NOT NULL,
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  instance_id   UUID NOT NULL REFERENCES n8n_instances(id) ON DELETE CASCADE,
  data          JSONB NOT NULL,
  cached_at     TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (id, workspace_id, instance_id)
);

-- ── Execution Snapshots (historical analytics) ─────────────
CREATE TABLE IF NOT EXISTS execution_snapshots (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workspace_id  UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  workflow_id   TEXT NOT NULL,
  instance_id   UUID NOT NULL REFERENCES n8n_instances(id) ON DELETE CASCADE,
  snapshot_date DATE NOT NULL,
  success_count INTEGER DEFAULT 0,
  error_count   INTEGER DEFAULT 0,
  avg_duration  INTEGER,          -- milliseconds
  UNIQUE (workspace_id, workflow_id, instance_id, snapshot_date)
);

CREATE INDEX IF NOT EXISTS exec_snapshots_workflow_idx ON execution_snapshots (workflow_id, workspace_id);

-- ── Row Level Security ──────────────────────────────────────
ALTER TABLE workspaces          ENABLE ROW LEVEL SECURITY;
ALTER TABLE n8n_instances       ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_members   ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow_cache      ENABLE ROW LEVEL SECURITY;
ALTER TABLE execution_snapshots ENABLE ROW LEVEL SECURITY;

-- Members can read their workspaces
CREATE POLICY workspace_select ON workspaces
  FOR SELECT USING (
    id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid()
    )
  );

-- Members can read instances in their workspaces
CREATE POLICY instances_select ON n8n_instances
  FOR SELECT USING (
    workspace_id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid()
    )
  );

-- Members can read their membership rows
CREATE POLICY members_select ON workspace_members
  FOR SELECT USING (user_id = auth.uid());

-- Admins/owners can insert members
CREATE POLICY members_insert ON workspace_members
  FOR INSERT WITH CHECK (
    workspace_id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

-- ── Helper Function: get_user_workspaces ───────────────────
CREATE OR REPLACE FUNCTION get_user_workspaces(p_user_id UUID)
RETURNS TABLE (
  workspace_id UUID,
  name TEXT,
  slug TEXT,
  plan TEXT,
  role TEXT
) LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT
    w.id,
    w.name,
    w.slug,
    w.plan,
    wm.role
  FROM workspaces w
  JOIN workspace_members wm ON wm.workspace_id = w.id
  WHERE wm.user_id = p_user_id
  ORDER BY w.created_at;
$$;

-- ── Seed: Demo workspace (for development) ─────────────────
-- INSERT INTO workspaces (name, slug, plan) VALUES ('Demo', 'demo', 'pro');
