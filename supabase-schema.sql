-- ===================================
-- Dr. Rey-Sheng Her Academic Website
-- Supabase Database Schema
-- ===================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===================================
-- 1. CONTACTS TABLE
-- Store contact form submissions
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

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_is_read ON contacts(is_read);

-- ===================================
-- 2. COMMENTS TABLE
-- Store visitor comments/feedback
-- ===================================
CREATE TABLE IF NOT EXISTS comments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255),
  comment TEXT NOT NULL,
  page VARCHAR(50) NOT NULL, -- 'home', 'about', 'publications', etc.
  approved BOOLEAN DEFAULT false,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_comments_page ON comments(page);
CREATE INDEX IF NOT EXISTS idx_comments_approved ON comments(approved);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at DESC);

-- ===================================
-- 3. PUBLICATIONS TABLE
-- Store academic publications (dynamic management)
-- ===================================
CREATE TABLE IF NOT EXISTS publications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  subtitle VARCHAR(300),
  category VARCHAR(50) NOT NULL,
  publisher VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  description TEXT NOT NULL,
  isbn VARCHAR(20),
  purchase_url TEXT,
  cover_image_url TEXT,
  awards TEXT[], -- Array of award strings
  featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_publications_category ON publications(category);
CREATE INDEX IF NOT EXISTS idx_publications_year ON publications(year DESC);
CREATE INDEX IF NOT EXISTS idx_publications_featured ON publications(featured);
CREATE INDEX IF NOT EXISTS idx_publications_visible ON publications(visible);
CREATE INDEX IF NOT EXISTS idx_publications_sort_order ON publications(sort_order);

-- ===================================
-- 4. ANALYTICS TABLE
-- Store basic website analytics
-- ===================================
CREATE TABLE IF NOT EXISTS analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  page VARCHAR(100) NOT NULL,
  visitor_id VARCHAR(100), -- Can be session ID or fingerprint
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  language VARCHAR(10),
  screen_resolution VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for analytics queries
CREATE INDEX IF NOT EXISTS idx_analytics_page ON analytics(page);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_visitor_id ON analytics(visitor_id);

-- ===================================
-- 5. NEWSLETTER TABLE
-- Store newsletter subscriptions
-- ===================================
CREATE TABLE IF NOT EXISTS newsletter (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100),
  subscribed BOOLEAN DEFAULT true,
  language VARCHAR(10) DEFAULT 'zh',
  source VARCHAR(50), -- 'website', 'social', etc.
  confirmed BOOLEAN DEFAULT false,
  confirmation_token VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for newsletter queries
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed ON newsletter(subscribed);
CREATE INDEX IF NOT EXISTS idx_newsletter_confirmed ON newsletter(confirmed);

-- ===================================
-- TRIGGERS FOR UPDATED_AT
-- ===================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for publications table
CREATE TRIGGER update_publications_updated_at 
    BEFORE UPDATE ON publications 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for newsletter table
CREATE TRIGGER update_newsletter_updated_at 
    BEFORE UPDATE ON newsletter 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- ===================================
-- ROW LEVEL SECURITY (RLS)
-- ===================================

-- Enable RLS on all tables
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;

-- Public read access for publications (approved ones)
CREATE POLICY "Publications are publicly readable" ON publications
    FOR SELECT USING (visible = true);

-- Public read access for approved comments
CREATE POLICY "Approved comments are publicly readable" ON comments
    FOR SELECT USING (approved = true);

-- Allow public inserts for contacts, comments, analytics, newsletter
CREATE POLICY "Anyone can insert contacts" ON contacts
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert comments" ON comments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert analytics" ON analytics
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert newsletter subscriptions" ON newsletter
    FOR INSERT WITH CHECK (true);

-- ===================================
-- SAMPLE DATA FOR PUBLICATIONS
-- ===================================

INSERT INTO publications (title, subtitle, category, publisher, year, description, purchase_url, featured, sort_order) VALUES 
('善經濟：經濟的利他思想與實踐', '經濟的利他思想與實踐', '經濟哲學', '聯經出版', 2019, 
 '善經濟，就是從利他的角度從事經濟活動，以善的動機、善的方法，達到善的結果。', 
 'https://www.linkingbooks.com.tw/books/155204', true, 1),

('慈濟學概論', '', '宗教哲學', '聯經出版', 2017,
 '證嚴上人的「佛法生活化」，是期望每個人在生活中都能得到佛法的法益。',
 'https://www.linkingbooks.com.tw/books/120024', false, 2),

('利他到覺悟', '證嚴上人利他思想研究', '佛教哲學', '聯經出版', 2016,
 '從證嚴上人的利他實踐精神出發，探究佛教利他思想的再現與保存。',
 'https://www.linkingbooks.com.tw/books/120015', false, 3);

-- ===================================
-- FUNCTIONS FOR COMMON OPERATIONS
-- ===================================

-- Function to get publication statistics
CREATE OR REPLACE FUNCTION get_publication_stats()
RETURNS JSON AS $$
BEGIN
    RETURN (
        SELECT json_build_object(
            'total_books', COUNT(*),
            'categories', COUNT(DISTINCT category),
            'featured_books', COUNT(*) FILTER (WHERE featured = true),
            'recent_books', COUNT(*) FILTER (WHERE year >= EXTRACT(YEAR FROM NOW()) - 5)
        )
        FROM publications
        WHERE visible = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get comment count by page
CREATE OR REPLACE FUNCTION get_comment_count(page_name TEXT)
RETURNS INTEGER AS $$
BEGIN
    RETURN (
        SELECT COUNT(*)
        FROM comments
        WHERE page = page_name AND approved = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===================================
-- VIEWS FOR COMMON QUERIES
-- ===================================

-- View for publication categories with counts
CREATE OR REPLACE VIEW publication_categories AS
SELECT 
    category,
    COUNT(*) as book_count,
    MIN(year) as earliest_year,
    MAX(year) as latest_year
FROM publications
WHERE visible = true
GROUP BY category
ORDER BY book_count DESC;

-- View for recent contacts (last 30 days)
CREATE OR REPLACE VIEW recent_contacts AS
SELECT 
    id, name, email, subject, 
    LEFT(message, 100) as message_preview,
    is_read, created_at
FROM contacts
WHERE created_at >= NOW() - INTERVAL '30 days'
ORDER BY created_at DESC;

COMMIT;