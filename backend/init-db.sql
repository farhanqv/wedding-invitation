-- ============================================
-- Wedding Invitation Database Schema
-- PostgreSQL 15+
-- MODIFIED FOR PORTFOLIO PROJECT
-- Supports anonymous invitations & session-based creation
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- DROP TABLES (for clean reinstall)
-- ============================================
DROP TABLE IF EXISTS wishes CASCADE;
DROP TABLE IF EXISTS love_stories CASCADE;
DROP TABLE IF EXISTS guest_lists CASCADE;
DROP TABLE IF EXISTS gallery CASCADE;
DROP TABLE IF EXISTS event_schedules CASCADE;
DROP TABLE IF EXISTS invitations CASCADE;
DROP TABLE IF EXISTS music CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    invitation_quota INTEGER DEFAULT 1 CHECK (invitation_quota >= 0),
    paid_type VARCHAR(20) DEFAULT 'free' CHECK (paid_type IN ('free', 'basic', 'premium', 'enterprise')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_at ON users(created_at);

-- ============================================
-- MUSIC TABLE
-- ============================================
CREATE TABLE music (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255),
    artist VARCHAR(255),
    file_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for music
CREATE INDEX idx_music_title ON music(title);
CREATE INDEX idx_music_artist ON music(artist);

-- ============================================
-- INVITATIONS TABLE (MODIFIED FOR ANONYMOUS SUPPORT)
-- ============================================
CREATE TABLE invitations (
    invitation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,  -- NULLABLE for anonymous invitations
    
    -- Bride information
    bride_name VARCHAR(100),
    bride_subtitle TEXT,
    bride_instagram VARCHAR(100),
    bride_facebook VARCHAR(100),
    bride_twitter VARCHAR(100),
    bride_youtube VARCHAR(100),
    
    -- Groom information
    groom_name VARCHAR(100),
    groom_subtitle TEXT,
    groom_instagram VARCHAR(100),
    groom_facebook VARCHAR(100),
    groom_twitter VARCHAR(100),
    groom_youtube VARCHAR(100),
    
    -- Invitation settings
    theme VARCHAR(50) DEFAULT 'classic',
    gift TEXT,
    rsvp VARCHAR(20),
    streaming_url TEXT,
    instagram_story TEXT,
    quote_text TEXT,
    quote_author VARCHAR(100),
    settings JSONB DEFAULT '{}'::jsonb,
    
    -- Music reference
    music_id UUID,
    
    -- Metadata
    is_published BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    
    -- ANONYMOUS INVITATION SUPPORT
    is_anonymous BOOLEAN DEFAULT false,
    session_token VARCHAR(255),  -- For tracking anonymous users
    expires_at TIMESTAMP WITH TIME ZONE,  -- For temporary invitations (48 hours default)
    claimed_at TIMESTAMP WITH TIME ZONE,  -- When user registers and claims it
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign keys (user_id is now NULLABLE)
    CONSTRAINT fk_invitations_user FOREIGN KEY (user_id) 
        REFERENCES users(user_id) ON DELETE SET NULL,
    CONSTRAINT fk_invitations_music FOREIGN KEY (music_id) 
        REFERENCES music(id) ON DELETE SET NULL,
    
    -- Business logic constraints
    CONSTRAINT chk_anonymous_or_user CHECK (
        (is_anonymous = true AND user_id IS NULL) OR 
        (is_anonymous = false AND user_id IS NOT NULL)
    )
);

-- Indexes for invitations
CREATE INDEX idx_invitations_user_id ON invitations(user_id);
CREATE INDEX idx_invitations_music_id ON invitations(music_id);
CREATE INDEX idx_invitations_created_at ON invitations(created_at);
CREATE INDEX idx_invitations_is_published ON invitations(is_published);
CREATE INDEX idx_invitations_is_archived ON invitations(is_archived);
CREATE INDEX idx_invitations_theme ON invitations(theme);
CREATE INDEX idx_invitations_is_anonymous ON invitations(is_anonymous);
CREATE INDEX idx_invitations_session_token ON invitations(session_token) WHERE session_token IS NOT NULL;
CREATE INDEX idx_invitations_expires_at ON invitations(expires_at) WHERE expires_at IS NOT NULL;

-- GIN index for JSONB settings
CREATE INDEX idx_invitations_settings ON invitations USING GIN (settings);

-- ============================================
-- EVENT_SCHEDULES TABLE
-- ============================================
CREATE TABLE event_schedules (
    event_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    event_name VARCHAR(100),
    location VARCHAR(200),
    address TEXT,
    event_date DATE,
    start_time TIME,
    end_time TIME,
    timezone VARCHAR(10) DEFAULT 'GMT+7',
    navigation_map_url TEXT,
    order_number INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_event_schedules_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for event_schedules
CREATE INDEX idx_event_schedules_invitation_id ON event_schedules(invitation_id);
CREATE INDEX idx_event_schedules_event_date ON event_schedules(event_date);
CREATE INDEX idx_event_schedules_order ON event_schedules(invitation_id, order_number);

-- ============================================
-- GALLERY TABLE
-- ============================================
CREATE TABLE gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    image_url TEXT NOT NULL,
    caption VARCHAR(255),
    order_number INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_gallery_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for gallery
CREATE INDEX idx_gallery_invitation_id ON gallery(invitation_id);
CREATE INDEX idx_gallery_order ON gallery(invitation_id, order_number);

-- ============================================
-- GUEST_LISTS TABLE
-- ============================================
CREATE TABLE guest_lists (
    guest_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    guest_group VARCHAR(100),
    invitation_status VARCHAR(50) DEFAULT 'pending' 
        CHECK (invitation_status IN ('pending', 'sent', 'opened', 'bounced')),
    rsvp_status VARCHAR(50) DEFAULT 'pending' 
        CHECK (rsvp_status IN ('pending', 'attending', 'not_attending', 'maybe')),
    plus_one_allowed BOOLEAN DEFAULT false,
    plus_one_count INTEGER DEFAULT 0,
    notes TEXT,
    invitation_sent_at TIMESTAMP WITH TIME ZONE,
    invitation_opened_at TIMESTAMP WITH TIME ZONE,
    rsvp_responded_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_guest_lists_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for guest_lists
CREATE INDEX idx_guest_lists_invitation_id ON guest_lists(invitation_id);
CREATE INDEX idx_guest_lists_name ON guest_lists(name);
CREATE INDEX idx_guest_lists_email ON guest_lists(email);
CREATE INDEX idx_guest_lists_group ON guest_lists(guest_group);
CREATE INDEX idx_guest_lists_rsvp_status ON guest_lists(rsvp_status);
CREATE INDEX idx_guest_lists_invitation_status ON guest_lists(invitation_status);

-- ============================================
-- LOVE_STORIES TABLE
-- ============================================
CREATE TABLE love_stories (
    story_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    story_order INTEGER NOT NULL,
    title VARCHAR(200),
    text_content TEXT,
    picture_url TEXT,
    story_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_love_stories_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE,
    
    -- Unique constraint for order within invitation
    CONSTRAINT uq_love_stories_order UNIQUE (invitation_id, story_order)
);

-- Indexes for love_stories
CREATE INDEX idx_love_stories_invitation_id ON love_stories(invitation_id);
CREATE INDEX idx_love_stories_order ON love_stories(invitation_id, story_order);

-- ============================================
-- WISHES TABLE
-- ============================================
CREATE TABLE wishes (
    wish_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    sender_name VARCHAR(100),
    sender_email VARCHAR(100),
    message TEXT,
    is_approved BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_wishes_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for wishes
CREATE INDEX idx_wishes_invitation_id ON wishes(invitation_id);
CREATE INDEX idx_wishes_created_at ON wishes(created_at DESC);
CREATE INDEX idx_wishes_is_approved ON wishes(is_approved);
CREATE INDEX idx_wishes_is_featured ON wishes(is_featured);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at trigger to all tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_music_updated_at BEFORE UPDATE ON music
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invitations_updated_at BEFORE UPDATE ON invitations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_event_schedules_updated_at BEFORE UPDATE ON event_schedules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guest_lists_updated_at BEFORE UPDATE ON guest_lists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_love_stories_updated_at BEFORE UPDATE ON love_stories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wishes_updated_at BEFORE UPDATE ON wishes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to set default expiration for anonymous invitations (48 hours)
CREATE OR REPLACE FUNCTION set_anonymous_expiration()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_anonymous = true AND NEW.expires_at IS NULL THEN
        NEW.expires_at = CURRENT_TIMESTAMP + INTERVAL '48 hours';
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER set_anonymous_invitation_expiration 
    BEFORE INSERT ON invitations
    FOR EACH ROW EXECUTE FUNCTION set_anonymous_expiration();

-- ============================================
-- SEED DATA (FOR PORTFOLIO DEMO)
-- ============================================

-- Insert admin user (password: admin123)
INSERT INTO users (username, email, password_hash, role, invitation_quota, paid_type)
VALUES (
    'admin',
    'admin@wedding-demo.com',
    '$2b$10$YourHashedPasswordHere',
    'admin',
    999,
    'enterprise'
);

-- Insert demo user (password: demo123)
INSERT INTO users (user_id, username, email, password_hash, role, invitation_quota, paid_type)
VALUES (
    '22222222-2222-2222-2222-222222222222',
    'demo_user',
    'demo@wedding-demo.com',
    '$2b$10$YourHashedPasswordHere',
    'user',
    5,
    'premium'
);

-- Insert sample music tracks
INSERT INTO music (id, title, artist, file_url) VALUES
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'A Thousand Years', 'Christina Perri', 'https://example.com/music/thousand-years.mp3'),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Perfect', 'Ed Sheeran', 'https://example.com/music/perfect.mp3'),
    ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'All of Me', 'John Legend', 'https://example.com/music/all-of-me.mp3'),
    ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Marry You', 'Bruno Mars', 'https://example.com/music/marry-you.mp3'),
    ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Thinking Out Loud', 'Ed Sheeran', 'https://example.com/music/thinking-out-loud.mp3');

-- Insert TEMPLATE invitations (for gallery/preview) - PUBLISHED & OWNED BY DEMO USER
INSERT INTO invitations (invitation_id, user_id, bride_name, groom_name, bride_subtitle, groom_subtitle, theme, is_published, is_anonymous, settings, music_id, created_at)
VALUES 
    -- Classic Template
    (
        '11111111-1111-1111-1111-111111111111',
        '22222222-2222-2222-2222-222222222222',
        'Jane Smith',
        'John Doe',
        'Daughter of Mr. & Mrs. Smith',
        'Son of Mr. & Mrs. Doe',
        'classic',
        true,
        false,
        '{"invitationTitle": "Classic Wedding Template", "labelInvitation": "You are Invited!", "template": "classic", "isTemplate": true}'::jsonb,
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        CURRENT_TIMESTAMP
    ),
    -- Modern Template
    (
        '22222222-2222-2222-2222-222222222222',
        '22222222-2222-2222-2222-222222222222',
        'Emily Rose',
        'Michael Chen',
        'Daughter of Mr. & Mrs. Rose',
        'Son of Mr. & Mrs. Chen',
        'modern',
        true,
        false,
        '{"invitationTitle": "Modern Wedding Template", "labelInvitation": "Join Us!", "template": "modern", "isTemplate": true}'::jsonb,
        'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        CURRENT_TIMESTAMP
    ),
    -- Elegant Template
    (
        '33333333-3333-3333-3333-333333333333',
        '22222222-2222-2222-2222-222222222222',
        'Sarah Anderson',
        'David Martinez',
        'Daughter of Mr. & Mrs. Anderson',
        'Son of Mr. & Mrs. Martinez',
        'elegant',
        true,
        false,
        '{"invitationTitle": "Elegant Wedding Template", "labelInvitation": "Celebrate With Us", "template": "elegant", "isTemplate": true}'::jsonb,
        'cccccccc-cccc-cccc-cccc-cccccccccccc',
        CURRENT_TIMESTAMP
    );

-- Insert sample event schedules for templates
INSERT INTO event_schedules (invitation_id, event_name, location, address, event_date, start_time, end_time, order_number)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Wedding Ceremony', 'Grand Ballroom', 'Jl. Example No. 1, Jakarta', '2026-12-25', '10:00', '12:00', 1),
    ('11111111-1111-1111-1111-111111111111', 'Reception', 'Grand Ballroom', 'Jl. Example No. 1, Jakarta', '2026-12-25', '18:00', '22:00', 2),
    ('22222222-2222-2222-2222-222222222222', 'Ceremony', 'Beach Resort', 'Bali Beach, Bali', '2026-11-15', '16:00', '18:00', 1),
    ('33333333-3333-3333-3333-333333333333', 'Wedding', 'Royal Hotel', 'Luxury Street No. 5', '2027-01-10', '14:00', '20:00', 1);

-- ============================================
-- VIEWS (for analytics and stats)
-- ============================================

-- View for invitation statistics
CREATE OR REPLACE VIEW invitation_stats AS
SELECT 
    i.invitation_id,
    i.user_id,
    i.bride_name,
    i.groom_name,
    i.theme,
    i.is_published,
    i.is_anonymous,
    i.view_count,
    CASE 
        WHEN i.is_anonymous AND i.expires_at < CURRENT_TIMESTAMP THEN true
        ELSE false
    END as is_expired,
    COUNT(DISTINCT g.guest_id) as total_guests,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'attending' THEN g.guest_id END) as attending_count,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'not_attending' THEN g.guest_id END) as not_attending_count,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'pending' THEN g.guest_id END) as pending_count,
    COUNT(DISTINCT w.wish_id) as wish_count,
    COUNT(DISTINCT es.event_id) as event_count,
    COUNT(DISTINCT ga.id) as gallery_count,
    i.created_at,
    i.updated_at,
    i.claimed_at,
    i.expires_at
FROM invitations i
LEFT JOIN guest_lists g ON i.invitation_id = g.invitation_id
LEFT JOIN wishes w ON i.invitation_id = w.invitation_id AND w.is_approved = true
LEFT JOIN event_schedules es ON i.invitation_id = es.invitation_id
LEFT JOIN gallery ga ON i.invitation_id = ga.invitation_id
GROUP BY i.invitation_id;

-- ============================================
-- CLEANUP FUNCTION (for expired anonymous invitations)
-- ============================================

CREATE OR REPLACE FUNCTION cleanup_expired_anonymous_invitations()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM invitations 
    WHERE is_anonymous = true 
      AND expires_at < CURRENT_TIMESTAMP
      AND claimed_at IS NULL;
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Schedule cleanup to run (you can call this periodically via cron or pg_cron)
-- SELECT cleanup_expired_anonymous_invitations();

-- ============================================
-- COMMENTS (Documentation)
-- ============================================

COMMENT ON TABLE users IS 'System users who create wedding invitations';
COMMENT ON TABLE invitations IS 'Main invitation records - supports both authenticated and anonymous users';
COMMENT ON TABLE event_schedules IS 'Wedding event schedules (ceremony, reception, etc.)';
COMMENT ON TABLE gallery IS 'Photo gallery for each invitation';
COMMENT ON TABLE guest_lists IS 'Guest list with RSVP tracking';
COMMENT ON TABLE love_stories IS 'Couple love story timeline';
COMMENT ON TABLE wishes IS 'Guest wishes and congratulations';
COMMENT ON TABLE music IS 'Background music library';

COMMENT ON COLUMN invitations.user_id IS 'NULL for anonymous invitations, populated when user registers';
COMMENT ON COLUMN invitations.is_anonymous IS 'True for invitations created without login';
COMMENT ON COLUMN invitations.session_token IS 'Token to track anonymous invitations in browser session';
COMMENT ON COLUMN invitations.expires_at IS 'Expiration time for anonymous invitations (default 48 hours)';
COMMENT ON COLUMN invitations.claimed_at IS 'When anonymous invitation was claimed by registering user';
COMMENT ON COLUMN invitations.settings IS 'JSONB field for flexible invitation settings (fonts, colors, content, etc.)';

-- ============================================
-- GRANTS (Security)
-- ============================================

-- Grant permissions to application user (adjust username as needed)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO your_app_user;

-- ============================================
-- END OF SCHEMA
-- ============================================
EOF
cat init-db-portfolio.sql

Output
-- ============================================
-- Wedding Invitation Database Schema
-- PostgreSQL 15+
-- MODIFIED FOR PORTFOLIO PROJECT
-- Supports anonymous invitations & session-based creation
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- DROP TABLES (for clean reinstall)
-- ============================================
DROP TABLE IF EXISTS wishes CASCADE;
DROP TABLE IF EXISTS love_stories CASCADE;
DROP TABLE IF EXISTS guest_lists CASCADE;
DROP TABLE IF EXISTS gallery CASCADE;
DROP TABLE IF EXISTS event_schedules CASCADE;
DROP TABLE IF EXISTS invitations CASCADE;
DROP TABLE IF EXISTS music CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    invitation_quota INTEGER DEFAULT 1 CHECK (invitation_quota >= 0),
    paid_type VARCHAR(20) DEFAULT 'free' CHECK (paid_type IN ('free', 'basic', 'premium', 'enterprise')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created_at ON users(created_at);

-- ============================================
-- MUSIC TABLE
-- ============================================
CREATE TABLE music (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255),
    artist VARCHAR(255),
    file_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for music
CREATE INDEX idx_music_title ON music(title);
CREATE INDEX idx_music_artist ON music(artist);

-- ============================================
-- INVITATIONS TABLE (MODIFIED FOR ANONYMOUS SUPPORT)
-- ============================================
CREATE TABLE invitations (
    invitation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,  -- NULLABLE for anonymous invitations
    
    -- Bride information
    bride_name VARCHAR(100),
    bride_subtitle TEXT,
    bride_instagram VARCHAR(100),
    bride_facebook VARCHAR(100),
    bride_twitter VARCHAR(100),
    bride_youtube VARCHAR(100),
    
    -- Groom information
    groom_name VARCHAR(100),
    groom_subtitle TEXT,
    groom_instagram VARCHAR(100),
    groom_facebook VARCHAR(100),
    groom_twitter VARCHAR(100),
    groom_youtube VARCHAR(100),
    
    -- Invitation settings
    theme VARCHAR(50) DEFAULT 'classic',
    gift TEXT,
    rsvp VARCHAR(20),
    streaming_url TEXT,
    instagram_story TEXT,
    quote_text TEXT,
    quote_author VARCHAR(100),
    settings JSONB DEFAULT '{}'::jsonb,
    
    -- Music reference
    music_id UUID,
    
    -- Metadata
    is_published BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    
    -- ANONYMOUS INVITATION SUPPORT
    is_anonymous BOOLEAN DEFAULT false,
    session_token VARCHAR(255),  -- For tracking anonymous users
    expires_at TIMESTAMP WITH TIME ZONE,  -- For temporary invitations (48 hours default)
    claimed_at TIMESTAMP WITH TIME ZONE,  -- When user registers and claims it
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign keys (user_id is now NULLABLE)
    CONSTRAINT fk_invitations_user FOREIGN KEY (user_id) 
        REFERENCES users(user_id) ON DELETE SET NULL,
    CONSTRAINT fk_invitations_music FOREIGN KEY (music_id) 
        REFERENCES music(id) ON DELETE SET NULL,
    
    -- Business logic constraints
    CONSTRAINT chk_anonymous_or_user CHECK (
        (is_anonymous = true AND user_id IS NULL) OR 
        (is_anonymous = false AND user_id IS NOT NULL)
    )
);

-- Indexes for invitations
CREATE INDEX idx_invitations_user_id ON invitations(user_id);
CREATE INDEX idx_invitations_music_id ON invitations(music_id);
CREATE INDEX idx_invitations_created_at ON invitations(created_at);
CREATE INDEX idx_invitations_is_published ON invitations(is_published);
CREATE INDEX idx_invitations_is_archived ON invitations(is_archived);
CREATE INDEX idx_invitations_theme ON invitations(theme);
CREATE INDEX idx_invitations_is_anonymous ON invitations(is_anonymous);
CREATE INDEX idx_invitations_session_token ON invitations(session_token) WHERE session_token IS NOT NULL;
CREATE INDEX idx_invitations_expires_at ON invitations(expires_at) WHERE expires_at IS NOT NULL;

-- GIN index for JSONB settings
CREATE INDEX idx_invitations_settings ON invitations USING GIN (settings);

-- ============================================
-- EVENT_SCHEDULES TABLE
-- ============================================
CREATE TABLE event_schedules (
    event_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    event_name VARCHAR(100),
    location VARCHAR(200),
    address TEXT,
    event_date DATE,
    start_time TIME,
    end_time TIME,
    timezone VARCHAR(10) DEFAULT 'GMT+7',
    navigation_map_url TEXT,
    order_number INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_event_schedules_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for event_schedules
CREATE INDEX idx_event_schedules_invitation_id ON event_schedules(invitation_id);
CREATE INDEX idx_event_schedules_event_date ON event_schedules(event_date);
CREATE INDEX idx_event_schedules_order ON event_schedules(invitation_id, order_number);

-- ============================================
-- GALLERY TABLE
-- ============================================
CREATE TABLE gallery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    image_url TEXT NOT NULL,
    caption VARCHAR(255),
    order_number INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_gallery_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for gallery
CREATE INDEX idx_gallery_invitation_id ON gallery(invitation_id);
CREATE INDEX idx_gallery_order ON gallery(invitation_id, order_number);

-- ============================================
-- GUEST_LISTS TABLE
-- ============================================
CREATE TABLE guest_lists (
    guest_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    guest_group VARCHAR(100),
    invitation_status VARCHAR(50) DEFAULT 'pending' 
        CHECK (invitation_status IN ('pending', 'sent', 'opened', 'bounced')),
    rsvp_status VARCHAR(50) DEFAULT 'pending' 
        CHECK (rsvp_status IN ('pending', 'attending', 'not_attending', 'maybe')),
    plus_one_allowed BOOLEAN DEFAULT false,
    plus_one_count INTEGER DEFAULT 0,
    notes TEXT,
    invitation_sent_at TIMESTAMP WITH TIME ZONE,
    invitation_opened_at TIMESTAMP WITH TIME ZONE,
    rsvp_responded_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_guest_lists_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for guest_lists
CREATE INDEX idx_guest_lists_invitation_id ON guest_lists(invitation_id);
CREATE INDEX idx_guest_lists_name ON guest_lists(name);
CREATE INDEX idx_guest_lists_email ON guest_lists(email);
CREATE INDEX idx_guest_lists_group ON guest_lists(guest_group);
CREATE INDEX idx_guest_lists_rsvp_status ON guest_lists(rsvp_status);
CREATE INDEX idx_guest_lists_invitation_status ON guest_lists(invitation_status);

-- ============================================
-- LOVE_STORIES TABLE
-- ============================================
CREATE TABLE love_stories (
    story_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    story_order INTEGER NOT NULL,
    title VARCHAR(200),
    text_content TEXT,
    picture_url TEXT,
    story_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_love_stories_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE,
    
    -- Unique constraint for order within invitation
    CONSTRAINT uq_love_stories_order UNIQUE (invitation_id, story_order)
);

-- Indexes for love_stories
CREATE INDEX idx_love_stories_invitation_id ON love_stories(invitation_id);
CREATE INDEX idx_love_stories_order ON love_stories(invitation_id, story_order);

-- ============================================
-- WISHES TABLE
-- ============================================
CREATE TABLE wishes (
    wish_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_id UUID NOT NULL,
    sender_name VARCHAR(100),
    sender_email VARCHAR(100),
    message TEXT,
    is_approved BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_wishes_invitation FOREIGN KEY (invitation_id) 
        REFERENCES invitations(invitation_id) ON DELETE CASCADE
);

-- Indexes for wishes
CREATE INDEX idx_wishes_invitation_id ON wishes(invitation_id);
CREATE INDEX idx_wishes_created_at ON wishes(created_at DESC);
CREATE INDEX idx_wishes_is_approved ON wishes(is_approved);
CREATE INDEX idx_wishes_is_featured ON wishes(is_featured);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at trigger to all tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_music_updated_at BEFORE UPDATE ON music
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invitations_updated_at BEFORE UPDATE ON invitations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_event_schedules_updated_at BEFORE UPDATE ON event_schedules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_updated_at BEFORE UPDATE ON gallery
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guest_lists_updated_at BEFORE UPDATE ON guest_lists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_love_stories_updated_at BEFORE UPDATE ON love_stories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wishes_updated_at BEFORE UPDATE ON wishes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to set default expiration for anonymous invitations (48 hours)
CREATE OR REPLACE FUNCTION set_anonymous_expiration()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_anonymous = true AND NEW.expires_at IS NULL THEN
        NEW.expires_at = CURRENT_TIMESTAMP + INTERVAL '48 hours';
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER set_anonymous_invitation_expiration 
    BEFORE INSERT ON invitations
    FOR EACH ROW EXECUTE FUNCTION set_anonymous_expiration();

-- ============================================
-- SEED DATA (FOR PORTFOLIO DEMO)
-- ============================================

-- Insert admin user (password: admin123)
INSERT INTO users (username, email, password_hash, role, invitation_quota, paid_type)
VALUES (
    'admin',
    'admin@wedding-demo.com',
    '$2b$10$YourHashedPasswordHere',
    'admin',
    999,
    'enterprise'
);

-- Insert demo user (password: demo123)
INSERT INTO users (user_id, username, email, password_hash, role, invitation_quota, paid_type)
VALUES (
    '22222222-2222-2222-2222-222222222222',
    'demo_user',
    'demo@wedding-demo.com',
    '$2b$10$YourHashedPasswordHere',
    'user',
    5,
    'premium'
);

-- Insert sample music tracks
INSERT INTO music (id, title, artist, file_url) VALUES
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'A Thousand Years', 'Christina Perri', 'https://example.com/music/thousand-years.mp3'),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Perfect', 'Ed Sheeran', 'https://example.com/music/perfect.mp3'),
    ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'All of Me', 'John Legend', 'https://example.com/music/all-of-me.mp3'),
    ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Marry You', 'Bruno Mars', 'https://example.com/music/marry-you.mp3'),
    ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Thinking Out Loud', 'Ed Sheeran', 'https://example.com/music/thinking-out-loud.mp3');

-- Insert TEMPLATE invitations (for gallery/preview) - PUBLISHED & OWNED BY DEMO USER
INSERT INTO invitations (invitation_id, user_id, bride_name, groom_name, bride_subtitle, groom_subtitle, theme, is_published, is_anonymous, settings, music_id, created_at)
VALUES 
    -- Classic Template
    (
        '11111111-1111-1111-1111-111111111111',
        '22222222-2222-2222-2222-222222222222',
        'Jane Smith',
        'John Doe',
        'Daughter of Mr. & Mrs. Smith',
        'Son of Mr. & Mrs. Doe',
        'classic',
        true,
        false,
        '{"invitationTitle": "Classic Wedding Template", "labelInvitation": "You are Invited!", "template": "classic", "isTemplate": true}'::jsonb,
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        CURRENT_TIMESTAMP
    ),
    -- Modern Template
    (
        '22222222-2222-2222-2222-222222222222',
        '22222222-2222-2222-2222-222222222222',
        'Emily Rose',
        'Michael Chen',
        'Daughter of Mr. & Mrs. Rose',
        'Son of Mr. & Mrs. Chen',
        'modern',
        true,
        false,
        '{"invitationTitle": "Modern Wedding Template", "labelInvitation": "Join Us!", "template": "modern", "isTemplate": true}'::jsonb,
        'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        CURRENT_TIMESTAMP
    ),
    -- Elegant Template
    (
        '33333333-3333-3333-3333-333333333333',
        '22222222-2222-2222-2222-222222222222',
        'Sarah Anderson',
        'David Martinez',
        'Daughter of Mr. & Mrs. Anderson',
        'Son of Mr. & Mrs. Martinez',
        'elegant',
        true,
        false,
        '{"invitationTitle": "Elegant Wedding Template", "labelInvitation": "Celebrate With Us", "template": "elegant", "isTemplate": true}'::jsonb,
        'cccccccc-cccc-cccc-cccc-cccccccccccc',
        CURRENT_TIMESTAMP
    );

-- Insert sample event schedules for templates
INSERT INTO event_schedules (invitation_id, event_name, location, address, event_date, start_time, end_time, order_number)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Wedding Ceremony', 'Grand Ballroom', 'Jl. Example No. 1, Jakarta', '2026-12-25', '10:00', '12:00', 1),
    ('11111111-1111-1111-1111-111111111111', 'Reception', 'Grand Ballroom', 'Jl. Example No. 1, Jakarta', '2026-12-25', '18:00', '22:00', 2),
    ('22222222-2222-2222-2222-222222222222', 'Ceremony', 'Beach Resort', 'Bali Beach, Bali', '2026-11-15', '16:00', '18:00', 1),
    ('33333333-3333-3333-3333-333333333333', 'Wedding', 'Royal Hotel', 'Luxury Street No. 5', '2027-01-10', '14:00', '20:00', 1);

-- ============================================
-- VIEWS (for analytics and stats)
-- ============================================

-- View for invitation statistics
CREATE OR REPLACE VIEW invitation_stats AS
SELECT 
    i.invitation_id,
    i.user_id,
    i.bride_name,
    i.groom_name,
    i.theme,
    i.is_published,
    i.is_anonymous,
    i.view_count,
    CASE 
        WHEN i.is_anonymous AND i.expires_at < CURRENT_TIMESTAMP THEN true
        ELSE false
    END as is_expired,
    COUNT(DISTINCT g.guest_id) as total_guests,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'attending' THEN g.guest_id END) as attending_count,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'not_attending' THEN g.guest_id END) as not_attending_count,
    COUNT(DISTINCT CASE WHEN g.rsvp_status = 'pending' THEN g.guest_id END) as pending_count,
    COUNT(DISTINCT w.wish_id) as wish_count,
    COUNT(DISTINCT es.event_id) as event_count,
    COUNT(DISTINCT ga.id) as gallery_count,
    i.created_at,
    i.updated_at,
    i.claimed_at,
    i.expires_at
FROM invitations i
LEFT JOIN guest_lists g ON i.invitation_id = g.invitation_id
LEFT JOIN wishes w ON i.invitation_id = w.invitation_id AND w.is_approved = true
LEFT JOIN event_schedules es ON i.invitation_id = es.invitation_id
LEFT JOIN gallery ga ON i.invitation_id = ga.invitation_id
GROUP BY i.invitation_id;

-- ============================================
-- CLEANUP FUNCTION (for expired anonymous invitations)
-- ============================================

CREATE OR REPLACE FUNCTION cleanup_expired_anonymous_invitations()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM invitations 
    WHERE is_anonymous = true 
      AND expires_at < CURRENT_TIMESTAMP
      AND claimed_at IS NULL;
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Schedule cleanup to run (you can call this periodically via cron or pg_cron)
-- SELECT cleanup_expired_anonymous_invitations();

-- ============================================
-- COMMENTS (Documentation)
-- ============================================

COMMENT ON TABLE users IS 'System users who create wedding invitations';
COMMENT ON TABLE invitations IS 'Main invitation records - supports both authenticated and anonymous users';
COMMENT ON TABLE event_schedules IS 'Wedding event schedules (ceremony, reception, etc.)';
COMMENT ON TABLE gallery IS 'Photo gallery for each invitation';
COMMENT ON TABLE guest_lists IS 'Guest list with RSVP tracking';
COMMENT ON TABLE love_stories IS 'Couple love story timeline';
COMMENT ON TABLE wishes IS 'Guest wishes and congratulations';
COMMENT ON TABLE music IS 'Background music library';

COMMENT ON COLUMN invitations.user_id IS 'NULL for anonymous invitations, populated when user registers';
COMMENT ON COLUMN invitations.is_anonymous IS 'True for invitations created without login';
COMMENT ON COLUMN invitations.session_token IS 'Token to track anonymous invitations in browser session';
COMMENT ON COLUMN invitations.expires_at IS 'Expiration time for anonymous invitations (default 48 hours)';
COMMENT ON COLUMN invitations.claimed_at IS 'When anonymous invitation was claimed by registering user';
COMMENT ON COLUMN invitations.settings IS 'JSONB field for flexible invitation settings (fonts, colors, content, etc.)';

-- ============================================
-- GRANTS (Security)
-- ============================================

-- Grant permissions to application user (adjust username as needed)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO your_app_user;

-- ============================================
-- END OF SCHEMA
-- ============================================