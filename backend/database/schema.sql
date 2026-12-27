CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS profile (
    id text PRIMARY KEY CHECK (id = 'owner'),
    full_name text NOT NULL,
    headline text NOT NULL,
    email text NOT NULL,
    github_url text NOT NULL,
    linkedin_url text,
    graduation_year integer,
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS education (
    id text PRIMARY KEY,
    profile_id text NOT NULL REFERENCES profile(id) ON DELETE CASCADE,
    degree text NOT NULL,
    institution text NOT NULL,
    status text NOT NULL,
    graduation_year integer,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
    id text PRIMARY KEY,
    name text NOT NULL,
    category text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
    id text PRIMARY KEY,
    name text NOT NULL,
    description text NOT NULL,
    category text NOT NULL,
    technologies text[] NOT NULL DEFAULT '{}',
    github_url text,
    demo_url text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS project_embeddings (
    project_id text PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE,
    embedding vector(384) NOT NULL,
    model text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS project_embeddings_vector_idx
    ON project_embeddings USING hnsw (embedding vector_cosine_ops);

CREATE TABLE IF NOT EXISTS knowledge_documents (
    id text PRIMARY KEY,
    title text NOT NULL,
    content text NOT NULL,
    source text NOT NULL,
    embedding vector(384),
    updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS knowledge_documents_vector_idx
    ON knowledge_documents USING hnsw (embedding vector_cosine_ops)
    WHERE embedding IS NOT NULL;

CREATE TABLE IF NOT EXISTS contact_messages (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(100) NOT NULL,
    email varchar(254) NOT NULL,
    subject varchar(160) NOT NULL,
    message varchar(5000) NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx ON contact_messages (created_at DESC);
