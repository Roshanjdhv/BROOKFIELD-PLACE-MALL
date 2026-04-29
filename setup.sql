-- SQL Script to set up the backend for Brookfield Place Admin Dashboard

-- 1. Create Event Bookings Table
CREATE TABLE IF NOT EXISTS event_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  event_type TEXT,
  budget TEXT,
  date DATE,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Sponsorship Leads Table
CREATE TABLE IF NOT EXISTS sponsorship_leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brand_name TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  email TEXT NOT NULL,
  budget TEXT,
  campaign_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Leasing Inquiries Table
CREATE TABLE IF NOT EXISTS leasing_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brand_name TEXT NOT NULL,
  category TEXT,
  space_required TEXT,
  budget TEXT,
  timeline TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE event_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsorship_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE leasing_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (for demo purposes)
CREATE POLICY "Allow public insert for bookings" ON event_bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert for sponsorship" ON sponsorship_leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert for leasing" ON leasing_inquiries FOR INSERT WITH CHECK (true);

-- Allow public read (for admin demo - in production, this would be restricted to authenticated admins)
CREATE POLICY "Allow public select for admin" ON event_bookings FOR SELECT USING (true);
CREATE POLICY "Allow public select for sponsorship" ON sponsorship_leads FOR SELECT USING (true);
CREATE POLICY "Allow public select for leasing" ON leasing_inquiries FOR SELECT USING (true);
-- 4. Create General Inquiries Table (from Navbar button)
CREATE TABLE IF NOT EXISTS general_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE general_inquiries ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Allow public insert for general" ON general_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select for admin general" ON general_inquiries FOR SELECT USING (true);
