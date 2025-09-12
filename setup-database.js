// Setup database via Supabase Management API
const setupDatabase = async () => {
  const API_BASE = 'https://api.supabase.com/v1/projects/ljlrpgayuijivplmjuge';
  const ACCESS_TOKEN = 'sbp_fa36e43c8706f84ff8d99c72044a10c42d20ba4e';
  
  const executeSQL = async (sql, description) => {
    try {
      console.log(`Executing: ${description}`);
      const response = await fetch(`${API_BASE}/database/query`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: sql })
      });
      
      const result = await response.text();
      console.log(`✅ ${description}: ${result}`);
      return result;
    } catch (error) {
      console.error(`❌ ${description} failed:`, error);
    }
  };

  // 1. Create contacts table
  await executeSQL(`
    CREATE TABLE IF NOT EXISTS contacts (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(200) NOT NULL,
      message TEXT NOT NULL,
      phone VARCHAR(20),
      organization VARCHAR(100),
      is_read BOOLEAN DEFAULT false,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `, 'Create contacts table');

  // 2. Create events table
  await executeSQL(`
    CREATE TABLE IF NOT EXISTS events (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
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
      status VARCHAR(20) DEFAULT 'upcoming',
      featured BOOLEAN DEFAULT false,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `, 'Create events table');

  // 3. Create event_registrations table
  await executeSQL(`
    CREATE TABLE IF NOT EXISTS event_registrations (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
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
  `, 'Create event_registrations table');

  // 4. Enable RLS and create policies
  await executeSQL(`
    ALTER TABLE events ENABLE ROW LEVEL SECURITY;
    ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
    ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
    
    DROP POLICY IF EXISTS "Events are publicly readable" ON events;
    CREATE POLICY "Events are publicly readable" ON events FOR SELECT USING (true);
    
    DROP POLICY IF EXISTS "Anyone can register" ON event_registrations;
    CREATE POLICY "Anyone can register" ON event_registrations FOR INSERT WITH CHECK (true);
    
    DROP POLICY IF EXISTS "Anyone can contact" ON contacts;
    CREATE POLICY "Anyone can contact" ON contacts FOR INSERT WITH CHECK (true);
  `, 'Setup security policies');

  // 5. Create view
  await executeSQL(`
    DROP VIEW IF EXISTS upcoming_events;
    CREATE VIEW upcoming_events AS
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
  `, 'Create upcoming_events view');

  // 6. Insert sample data
  await executeSQL(`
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
    ) ON CONFLICT DO NOTHING;
  `, 'Insert sample event data');

  console.log('🎉 Database setup completed!');
};

setupDatabase();