-- Migration: Create client portal tables
-- Created: 2025-01-21

-- Portal clients table
CREATE TABLE IF NOT EXISTS portal_clients (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    client_name TEXT NOT NULL,
    logo_url TEXT,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Portal resources table
CREATE TABLE IF NOT EXISTS portal_resources (
    id SERIAL PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES portal_clients(id),
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Portal sessions table
CREATE TABLE IF NOT EXISTS portal_sessions (
    id SERIAL PRIMARY KEY,
    session_id TEXT NOT NULL UNIQUE,
    client_id INTEGER NOT NULL REFERENCES portal_clients(id),
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    expires_at TIMESTAMP NOT NULL
);

-- Insert demo client
INSERT INTO portal_clients (username, password, client_name, logo_url) 
VALUES ('demo', 'password123', 'Demo Company Ltd', 'https://via.placeholder.com/200x80/2563eb/ffffff?text=Demo+Company')
ON CONFLICT (username) DO NOTHING;

-- Insert demo resources
INSERT INTO portal_resources (client_id, title, url, description) 
SELECT 
    pc.id,
    'Monthly Report - January 2025',
    'https://example.com/reports/jan-2025.pdf',
    'Comprehensive monthly performance analysis and insights'
FROM portal_clients pc 
WHERE pc.username = 'demo'
ON CONFLICT DO NOTHING;

INSERT INTO portal_resources (client_id, title, url, description) 
SELECT 
    pc.id,
    'AI Implementation Roadmap',
    'https://example.com/roadmaps/ai-implementation.pdf',
    'Strategic roadmap for AI integration across your organization'
FROM portal_clients pc 
WHERE pc.username = 'demo'
ON CONFLICT DO NOTHING;

INSERT INTO portal_resources (client_id, title, url, description) 
SELECT 
    pc.id,
    'Best Practices Guide',
    'https://example.com/guides/best-practices.pdf',
    'Industry best practices and recommendations'
FROM portal_clients pc 
WHERE pc.username = 'demo'
ON CONFLICT DO NOTHING;