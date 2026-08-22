-- OatMagic — Unified Leads Table Schema

CREATE TABLE IF NOT EXISTS leads (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    company_type VARCHAR(100),
    monthly_volume VARCHAR(100),
    region VARCHAR(100),
    full_name VARCHAR(255),
    company_name VARCHAR(255),
    phone VARCHAR(50),
    message TEXT,
    source VARCHAR(50) DEFAULT 'homepage_quote',
    consent BOOLEAN NOT NULL DEFAULT false,
    consent_timestamp TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- For existing tables, add the new columns idempotently:
ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS consent_timestamp TIMESTAMP WITH TIME ZONE;
