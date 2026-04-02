-- Capricorn Tours Demo Schema
-- Run this in your Supabase SQL editor for the capricorn-demos project

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clients table
CREATE TABLE ct_clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  notes TEXT DEFAULT '',
  total_spend DECIMAL(10,2) DEFAULT 0,
  booking_count INTEGER DEFAULT 0,
  type TEXT DEFAULT 'individual' CHECK (type IN ('individual', 'corporate', 'agency')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Drivers table
CREATE TABLE ct_drivers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT,
  vehicle_assigned TEXT,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'on_trip', 'off_duty')),
  license_number TEXT
);

-- Bookings table
CREATE TABLE ct_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id UUID REFERENCES ct_clients(id),
  client_name TEXT NOT NULL,
  driver_id UUID REFERENCES ct_drivers(id),
  driver_name TEXT,
  vehicle_type TEXT,
  vehicle_capacity INTEGER,
  pickup_address TEXT,
  dropoff_address TEXT,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  group_size INTEGER DEFAULT 1,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'in_progress', 'completed', 'cancelled')),
  price_quoted DECIMAL(10,2),
  price_final DECIMAL(10,2),
  notes TEXT DEFAULT '',
  service_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leads table
CREATE TABLE ct_leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  agency_name TEXT NOT NULL,
  contact_person TEXT,
  phone TEXT,
  email TEXT,
  country TEXT DEFAULT 'South Africa',
  specialty TEXT,
  stage TEXT DEFAULT 'identified' CHECK (stage IN ('identified', 'contacted', 'responded', 'meeting_booked', 'proposal_sent', 'contract_signed')),
  notes TEXT DEFAULT '',
  last_contacted_at TIMESTAMPTZ,
  estimated_monthly_value DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lead activities table
CREATE TABLE ct_lead_activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lead_id UUID NOT NULL REFERENCES ct_leads(id) ON DELETE CASCADE,
  type TEXT DEFAULT 'note' CHECK (type IN ('note', 'call', 'email', 'meeting')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE ct_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE ct_drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ct_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ct_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE ct_lead_activities ENABLE ROW LEVEL SECURITY;

-- RLS Policies (demo: all access for authenticated users)
CREATE POLICY "Users can manage own clients" ON ct_clients FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own drivers" ON ct_drivers FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own bookings" ON ct_bookings FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own leads" ON ct_leads FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage lead activities" ON ct_lead_activities
  FOR ALL USING (lead_id IN (SELECT id FROM ct_leads WHERE user_id = auth.uid()));

-- Indexes
CREATE INDEX idx_ct_bookings_date ON ct_bookings(booking_date);
CREATE INDEX idx_ct_bookings_status ON ct_bookings(status);
CREATE INDEX idx_ct_leads_stage ON ct_leads(stage);
