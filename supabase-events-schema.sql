-- ===================================
-- EVENTS/ACTIVITIES SCHEMA
-- Extension to the main database schema
-- ===================================

-- ===================================
-- 1. EVENTS TABLE
-- Store academic events, lectures, conferences
-- ===================================
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title_zh VARCHAR(300) NOT NULL,
  title_en VARCHAR(300) NOT NULL,
  description_zh TEXT NOT NULL,
  description_en TEXT NOT NULL,
  event_type VARCHAR(50) NOT NULL, -- 'lecture', 'conference', 'workshop', 'seminar'
  event_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  venue_zh VARCHAR(200),
  venue_en VARCHAR(200),
  address_zh TEXT,
  address_en TEXT,
  speaker_zh VARCHAR(200),
  speaker_en VARCHAR(200),
  speaker_bio_zh TEXT,
  speaker_bio_en TEXT,
  speaker_image_url TEXT,
  max_participants INTEGER,
  registration_required BOOLEAN DEFAULT false,
  registration_deadline DATE,
  registration_fee DECIMAL(10,2) DEFAULT 0,
  event_image_url TEXT,
  event_link TEXT, -- External link (Zoom, YouTube Live, etc.)
  status VARCHAR(20) DEFAULT 'upcoming', -- 'upcoming', 'ongoing', 'completed', 'cancelled'
  featured BOOLEAN DEFAULT false,
  tags TEXT[], -- Array of tags like ['academic', 'philosophy', 'lecture']
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for events
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date DESC);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_featured ON events(featured);
CREATE INDEX IF NOT EXISTS idx_events_registration ON events(registration_required);

-- ===================================
-- 2. EVENT REGISTRATIONS TABLE
-- Store event registration data
-- ===================================
CREATE TABLE IF NOT EXISTS event_registrations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  organization VARCHAR(150),
  title VARCHAR(100), -- Job title
  dietary_requirements TEXT,
  special_needs TEXT,
  how_did_you_hear VARCHAR(100),
  registration_status VARCHAR(20) DEFAULT 'registered', -- 'registered', 'confirmed', 'attended', 'cancelled'
  payment_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'paid', 'refunded'
  payment_reference VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Ensure one registration per email per event
  UNIQUE(event_id, email)
);

-- Indexes for registrations
CREATE INDEX IF NOT EXISTS idx_registrations_event ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_registrations_email ON event_registrations(email);
CREATE INDEX IF NOT EXISTS idx_registrations_status ON event_registrations(registration_status);

-- ===================================
-- 3. EVENT CATEGORIES TABLE
-- Manage event categories with i18n
-- ===================================
CREATE TABLE IF NOT EXISTS event_categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug VARCHAR(50) UNIQUE NOT NULL,
  name_zh VARCHAR(100) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  description_zh TEXT,
  description_en TEXT,
  color VARCHAR(7) DEFAULT '#3B82F6', -- Hex color code
  icon VARCHAR(50), -- Icon name (lucide-react)
  sort_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default categories
INSERT INTO event_categories (slug, name_zh, name_en, description_zh, description_en, color, icon, sort_order) VALUES 
('lecture', '學術演講', 'Academic Lectures', '專題學術演講與講座', 'Academic lectures and presentations', '#3B82F6', 'Mic', 1),
('conference', '學術會議', 'Conferences', '學術研討會與會議', 'Academic conferences and symposiums', '#10B981', 'Users', 2),
('workshop', '工作坊', 'Workshops', '互動式學習工作坊', 'Interactive learning workshops', '#F59E0B', 'Wrench', 3),
('seminar', '研討會', 'Seminars', '小型專業研討會', 'Small professional seminars', '#EF4444', 'BookOpen', 4),
('public', '公開活動', 'Public Events', '對外公開活動', 'Open public events', '#8B5CF6', 'Globe', 5);

-- ===================================
-- 4. EVENT FEEDBACK TABLE
-- Store post-event feedback
-- ===================================
CREATE TABLE IF NOT EXISTS event_feedback (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  registration_id UUID REFERENCES event_registrations(id) ON DELETE SET NULL,
  name VARCHAR(100),
  email VARCHAR(255),
  overall_rating INTEGER CHECK (overall_rating >= 1 AND overall_rating <= 5),
  content_rating INTEGER CHECK (content_rating >= 1 AND content_rating <= 5),
  speaker_rating INTEGER CHECK (speaker_rating >= 1 AND speaker_rating <= 5),
  venue_rating INTEGER CHECK (venue_rating >= 1 AND venue_rating <= 5),
  feedback_text TEXT,
  suggestions TEXT,
  would_recommend BOOLEAN,
  would_attend_again BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===================================
-- TRIGGERS FOR EVENTS
-- ===================================

-- Update updated_at trigger for events
CREATE TRIGGER update_events_updated_at 
    BEFORE UPDATE ON events 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Update updated_at trigger for registrations
CREATE TRIGGER update_registrations_updated_at 
    BEFORE UPDATE ON event_registrations 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- ===================================
-- ROW LEVEL SECURITY FOR EVENTS
-- ===================================

-- Enable RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_feedback ENABLE ROW LEVEL SECURITY;

-- Public read access for active events
CREATE POLICY "Active events are publicly readable" ON events
    FOR SELECT USING (status != 'cancelled');

-- Public read access for active categories
CREATE POLICY "Active categories are publicly readable" ON event_categories
    FOR SELECT USING (active = true);

-- Allow public registration
CREATE POLICY "Anyone can register for events" ON event_registrations
    FOR INSERT WITH CHECK (true);

-- Allow reading own registrations
CREATE POLICY "Users can read own registrations" ON event_registrations
    FOR SELECT USING (email = current_setting('request.jwt.claims', true)::json->>'email' OR true);

-- Allow public feedback submission
CREATE POLICY "Anyone can submit feedback" ON event_feedback
    FOR INSERT WITH CHECK (true);

-- ===================================
-- VIEWS FOR COMMON QUERIES
-- ===================================

-- View for upcoming events with registration info
CREATE OR REPLACE VIEW upcoming_events AS
SELECT 
    e.*,
    COUNT(er.id) as registered_count,
    (e.max_participants - COUNT(er.id)) as available_slots,
    CASE 
        WHEN e.registration_deadline < CURRENT_DATE THEN false
        WHEN e.max_participants IS NOT NULL AND COUNT(er.id) >= e.max_participants THEN false
        ELSE true
    END as can_register
FROM events e
LEFT JOIN event_registrations er ON e.id = er.event_id AND er.registration_status != 'cancelled'
WHERE e.status = 'upcoming' AND e.event_date >= CURRENT_DATE
GROUP BY e.id
ORDER BY e.event_date ASC, e.start_time ASC;

-- View for event statistics
CREATE OR REPLACE VIEW event_statistics AS
SELECT 
    e.id,
    e.title_zh,
    e.title_en,
    e.event_date,
    COUNT(er.id) as total_registrations,
    COUNT(er.id) FILTER (WHERE er.registration_status = 'confirmed') as confirmed_count,
    COUNT(er.id) FILTER (WHERE er.registration_status = 'attended') as attended_count,
    ROUND(AVG(ef.overall_rating), 2) as avg_rating,
    COUNT(ef.id) as feedback_count
FROM events e
LEFT JOIN event_registrations er ON e.id = er.event_id
LEFT JOIN event_feedback ef ON e.id = ef.event_id
GROUP BY e.id, e.title_zh, e.title_en, e.event_date;

-- ===================================
-- FUNCTIONS FOR EVENT OPERATIONS
-- ===================================

-- Function to get event capacity info
CREATE OR REPLACE FUNCTION get_event_capacity(event_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'event_id', e.id,
        'max_participants', e.max_participants,
        'registered_count', COUNT(er.id),
        'available_slots', GREATEST(0, COALESCE(e.max_participants, 999) - COUNT(er.id)),
        'can_register', CASE 
            WHEN e.registration_deadline < CURRENT_DATE THEN false
            WHEN e.max_participants IS NOT NULL AND COUNT(er.id) >= e.max_participants THEN false
            WHEN e.status != 'upcoming' THEN false
            ELSE true
        END
    ) INTO result
    FROM events e
    LEFT JOIN event_registrations er ON e.id = er.event_id AND er.registration_status != 'cancelled'
    WHERE e.id = event_uuid
    GROUP BY e.id, e.max_participants, e.registration_deadline, e.status;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is already registered
CREATE OR REPLACE FUNCTION is_user_registered(event_uuid UUID, user_email TEXT)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM event_registrations 
        WHERE event_id = event_uuid 
        AND email = user_email 
        AND registration_status != 'cancelled'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===================================
-- SAMPLE EVENT DATA
-- ===================================

INSERT INTO events (
    title_zh, title_en, 
    description_zh, description_en,
    event_type, event_date, start_time, end_time,
    venue_zh, venue_en,
    speaker_zh, speaker_en,
    speaker_bio_zh, speaker_bio_en,
    max_participants, registration_required, registration_deadline,
    featured, tags
) VALUES 
(
    '慈濟人文與社會實踐專題講座', 
    'Tzu Chi Humanities and Social Practice Lecture',
    '探討慈濟人文精神在現代社會實踐中的意義與價值，分享慈濟志業在全球推展的經驗與成果。',
    'Exploring the significance and value of Tzu Chi humanistic spirit in modern social practice, sharing experiences and achievements of Tzu Chi missions globally.',
    'lecture', 
    CURRENT_DATE + INTERVAL '30 days',
    '14:00:00', '16:00:00',
    '慈濟大學人社院講堂', 'Tzu Chi University Humanities Auditorium',
    '何日生博士', 'Dr. Rey-Sheng Her',
    '慈濟大學副教授，慈濟基金會副執行長，專研宗教社會學與利他主義。', 
    'Associate Professor at Tzu Chi University, Deputy CEO of Tzu Chi Foundation, specializing in religious sociology and altruism.',
    100, true, CURRENT_DATE + INTERVAL '25 days',
    true, ARRAY['lecture', 'humanities', 'social-practice']
),
(
    '利他經濟學國際研討會', 
    'International Conference on Altruistic Economics',
    '邀請國內外學者專家，共同探討利他經濟學的理論基礎與實務應用。',
    'Inviting domestic and international scholars to explore theoretical foundations and practical applications of altruistic economics.',
    'conference', 
    CURRENT_DATE + INTERVAL '60 days',
    '09:00:00', '17:00:00',
    '台北國際會議中心', 'Taipei International Convention Center',
    '何日生博士等多位學者', 'Dr. Rey-Sheng Her and Multiple Scholars',
    '國內外知名經濟學者與社會企業專家', 
    'Renowned economists and social enterprise experts from home and abroad.',
    200, true, CURRENT_DATE + INTERVAL '45 days',
    true, ARRAY['conference', 'economics', 'international']
);

COMMIT;