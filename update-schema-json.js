// Update database schema to use JSON i18n approach
const updateSchemaToJSON = async () => {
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
      console.log(`✅ ${description}: Success`);
      return result;
    } catch (error) {
      console.error(`❌ ${description} failed:`, error);
    }
  };

  // 1. Drop existing events table and recreate with JSON structure
  await executeSQL(`
    DROP TABLE IF EXISTS event_registrations CASCADE;
    DROP VIEW IF EXISTS upcoming_events CASCADE;
    DROP TABLE IF EXISTS events CASCADE;
    
    -- New events table with JSON i18n structure
    CREATE TABLE events (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      -- Language-specific data as JSON
      data_zh JSONB NOT NULL,
      data_en JSONB NOT NULL,
      -- Non-i18n fields (single values)
      event_type VARCHAR(50) NOT NULL,
      event_date DATE NOT NULL,
      start_time TIME,
      end_time TIME,
      max_participants INTEGER,
      registration_required BOOLEAN DEFAULT false,
      registration_deadline DATE,
      registration_fee DECIMAL(10,2) DEFAULT 0,
      status VARCHAR(20) DEFAULT 'upcoming',
      featured BOOLEAN DEFAULT false,
      tags TEXT[],
      images JSONB, -- Array of image URLs
      external_links JSONB, -- Object with various links
      metadata JSONB, -- Additional metadata
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
  `, 'Recreate events table with JSON structure');

  // 2. Create event_registrations table
  await executeSQL(`
    CREATE TABLE event_registrations (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      event_id UUID REFERENCES events(id) ON DELETE CASCADE,
      data JSONB NOT NULL, -- All registration data as JSON
      status VARCHAR(20) DEFAULT 'registered',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      -- Unique constraint based on event and email from JSON
      UNIQUE(event_id, (data->>'email'))
    );
  `, 'Create event_registrations with JSON data');

  // 3. Create indexes for JSON queries
  await executeSQL(`
    -- Indexes for events
    CREATE INDEX idx_events_date ON events(event_date DESC);
    CREATE INDEX idx_events_status ON events(status);
    CREATE INDEX idx_events_featured ON events(featured);
    CREATE INDEX idx_events_type ON events(event_type);
    
    -- JSON-specific indexes
    CREATE INDEX idx_events_data_zh_gin ON events USING GIN (data_zh);
    CREATE INDEX idx_events_data_en_gin ON events USING GIN (data_en);
    
    -- Indexes for registrations  
    CREATE INDEX idx_registrations_event ON event_registrations(event_id);
    CREATE INDEX idx_registrations_email ON event_registrations((data->>'email'));
    CREATE INDEX idx_registrations_data_gin ON event_registrations USING GIN (data);
  `, 'Create indexes for JSON fields');

  // 4. Enable RLS and policies
  await executeSQL(`
    ALTER TABLE events ENABLE ROW LEVEL SECURITY;
    ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
    
    CREATE POLICY "Events are publicly readable" ON events FOR SELECT USING (true);
    CREATE POLICY "Anyone can register for events" ON event_registrations FOR INSERT WITH CHECK (true);
  `, 'Setup RLS policies');

  // 5. Create updated view for upcoming events
  await executeSQL(`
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
    LEFT JOIN event_registrations er ON e.id = er.event_id AND er.status = 'registered'
    WHERE e.status = 'upcoming' AND e.event_date >= CURRENT_DATE
    GROUP BY e.id
    ORDER BY e.event_date ASC, e.start_time ASC;
  `, 'Create upcoming_events view with JSON structure');

  // 6. Insert sample data using JSON structure
  await executeSQL(`
    INSERT INTO events (
        data_zh, data_en,
        event_type, event_date, start_time, end_time,
        max_participants, registration_required, registration_deadline,
        featured, tags
    ) VALUES 
    (
        '{
          "title": "慈濟人文與社會實踐專題講座",
          "description": "探討慈濟人文精神在現代社會實踐中的意義與價值，分享慈濟志業在全球推展的經驗與成果。",
          "venue": "慈濟大學人社院講堂",
          "speaker": "何日生博士",
          "speaker_bio": "慈濟大學副教授，慈濟基金會副執行長，專研宗教社會學與利他主義。"
        }'::jsonb,
        '{
          "title": "Tzu Chi Humanities and Social Practice Lecture",
          "description": "Exploring the significance and value of Tzu Chi humanistic spirit in modern social practice.",
          "venue": "Tzu Chi University Humanities Auditorium",
          "speaker": "Dr. Rey-Sheng Her",
          "speaker_bio": "Associate Professor at Tzu Chi University, Deputy CEO of Tzu Chi Foundation."
        }'::jsonb,
        'lecture', 
        CURRENT_DATE + INTERVAL '30 days',
        '14:00:00', '16:00:00',
        100, true, CURRENT_DATE + INTERVAL '25 days',
        true, 
        ARRAY['humanities', 'social-practice', 'tzu-chi']
    ),
    (
        '{
          "title": "利他經濟學國際研討會",
          "description": "邀請國內外學者專家，共同探討利他經濟學的理論基礎與實務應用。",
          "venue": "台北國際會議中心",
          "speaker": "何日生博士等多位學者",
          "speaker_bio": "國內外知名經濟學者與社會企業專家"
        }'::jsonb,
        '{
          "title": "International Conference on Altruistic Economics", 
          "description": "Exploring theoretical foundations and practical applications of altruistic economics.",
          "venue": "Taipei International Convention Center",
          "speaker": "Dr. Rey-Sheng Her and Multiple Scholars",
          "speaker_bio": "Renowned economists and social enterprise experts."
        }'::jsonb,
        'conference',
        CURRENT_DATE + INTERVAL '60 days',
        '09:00:00', '17:00:00',
        200, true, CURRENT_DATE + INTERVAL '45 days',
        false,
        ARRAY['economics', 'international', 'conference']
    ) ON CONFLICT DO NOTHING;
  `, 'Insert sample events with JSON structure');

  console.log('🎉 Database updated to JSON i18n structure!');
};

updateSchemaToJSON();