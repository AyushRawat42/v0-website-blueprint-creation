-- Create leads table for inquiry form submissions
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  service_type TEXT NOT NULL, -- 'bpo', 'it_services', 'digital_marketing'
  message TEXT,
  budget_range TEXT, -- 'under_10k', '10k_50k', '50k_100k', '100k_plus'
  timeline TEXT, -- 'immediate', '1_month', '3_months', '6_months'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for quick lookups
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);

-- Create index on service type for lead routing
CREATE INDEX IF NOT EXISTS idx_leads_service_type ON leads(service_type);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows inserts from anonymous users (public form submissions)
CREATE POLICY "Allow public insert on leads"
  ON leads
  FOR INSERT
  WITH CHECK (true);

-- Create a policy that allows selecting leads (for admin dashboard)
CREATE POLICY "Allow select on leads"
  ON leads
  FOR SELECT
  USING (true);
