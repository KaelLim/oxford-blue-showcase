-- ===================================
-- Complete Database Schema for Dr. Rey-Sheng Her Website
-- Execute this in Supabase SQL Editor
-- ===================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===================================
-- 1. CONTACTS TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  phone VARCHAR(20),
  organization VARCHAR(100),
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_is_read ON contacts(is_read);

-- ===================================
-- 2. EVENTS TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title_zh VARCHAR(300) NOT NULL,
  title_en VARCHAR(300) NOT NULL,
  description_zh TEXT NOT NULL,
  description_en TEXT NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  event_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  venue_zh VARCHAR(200),
  venue_en VARCHAR(200),
  speaker_zh VARCHAR(200),
  speaker_en VARCHAR(200),
  max_participants INTEGER,
  registration_required BOOLEAN DEFAULT false,
  registration_deadline DATE,
  registration_fee DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'upcoming',
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date DESC);
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(featured);

-- ===================================
-- 3. EVENT REGISTRATIONS TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS event_registrations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  organization VARCHAR(150),
  title VARCHAR(100),
  registration_status VARCHAR(20) DEFAULT 'registered',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(event_id, email)
);

CREATE INDEX IF NOT EXISTS idx_registrations_event ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_registrations_email ON event_registrations(email);

-- ===================================
-- 4. ANALYTICS TABLE
-- ===================================
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  page VARCHAR(100) NOT NULL,
  visitor_id VARCHAR(100),
  language VARCHAR(10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_analytics_page ON analytics(page);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics(created_at DESC);

-- ===================================
-- ROW LEVEL SECURITY
-- ===================================

-- Enable RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Events are publicly readable" ON events FOR SELECT USING (true);
CREATE POLICY "Anyone can register for events" ON event_registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can contact" ON contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can track analytics" ON analytics FOR INSERT WITH CHECK (true);

-- ===================================
-- VIEWS
-- ===================================

-- Upcoming events with registration counts
CREATE OR REPLACE VIEW upcoming_events AS
SELECT 
    e.*,
    COALESCE(COUNT(er.id), 0) as registered_count,
    COALESCE(e.max_participants - COUNT(er.id), e.max_participants) as available_slots,
    CASE 
        WHEN e.registration_deadline < CURRENT_DATE THEN false
        WHEN e.max_participants IS NOT NULL AND COUNT(er.id) >= e.max_participants THEN false
        ELSE e.registration_required
    END as can_register
FROM events e
LEFT JOIN event_registrations er ON e.id = er.event_id AND er.registration_status = 'registered'
WHERE e.status = 'upcoming' AND e.event_date >= CURRENT_DATE
GROUP BY e.id
ORDER BY e.event_date ASC, e.start_time ASC;

-- ===================================
-- SAMPLE DATA
-- ===================================

-- Insert sample events
INSERT INTO events (
    title_zh, title_en, 
    description_zh, description_en,
    event_type, event_date, start_time, end_time,
    venue_zh, venue_en,
    speaker_zh, speaker_en,
    max_participants, registration_required, registration_deadline,
    featured
) VALUES 
(
    '慈濟人文與社會實踐專題講座', 
    'Tzu Chi Humanities and Social Practice Lecture',
    '探討慈濟人文精神在現代社會實踐中的意義與價值，分享慈濟志業在全球推展的經驗與成果。',
    'Exploring the significance and value of Tzu Chi humanistic spirit in modern social practice.',
    'lecture', 
    CURRENT_DATE + INTERVAL '30 days',
    '14:00:00', '16:00:00',
    '慈濟大學人社院講堂', 'Tzu Chi University Humanities Auditorium',
    '何日生博士', 'Dr. Rey-Sheng Her',
    100, true, CURRENT_DATE + INTERVAL '25 days',
    true
),
(
    '利他經濟學國際研討會', 
    'International Conference on Altruistic Economics',
    '邀請國內外學者專家，共同探討利他經濟學的理論基礎與實務應用。',
    'Exploring theoretical foundations and practical applications of altruistic economics.',
    'conference', 
    CURRENT_DATE + INTERVAL '60 days',
    '09:00:00', '17:00:00',
    '台北國際會議中心', 'Taipei International Convention Center',
    '何日生博士等多位學者', 'Dr. Rey-Sheng Her and scholars',
    200, true, CURRENT_DATE + INTERVAL '45 days',
    false
);

COMMIT;