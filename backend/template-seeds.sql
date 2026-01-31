-- Insert template data for the three designs
-- Using proper UUID format

INSERT INTO invitations (invitation_id, user_id, bride_name, groom_name, bride_subtitle, groom_subtitle, theme, is_published, is_anonymous, settings, music_id, quote_text, quote_author, bride_instagram, groom_instagram, created_at) VALUES

-- Classic Romance Template
('aaaaaaaa-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'Emily', 'Michael', 'Daughter of Mr. & Mrs. Rose', 'Son of Mr. & Mrs. Chen', 'classic', true, false, '{"invitationTitle": "Classic Romance", "labelInvitation": "You are Cordially Invited", "template": "classic"}'::jsonb, 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Love is composed of a single soul inhabiting two bodies.', 'Aristotle', 'emily_rose', 'michael_chen', CURRENT_TIMESTAMP),

-- Modern Minimal Template
('bbbbbbbb-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'ALEX', 'JORDAN', '', '', 'modern', true, false, '{"invitationTitle": "Modern Minimal", "labelInvitation": "Wedding Invitation", "template": "modern"}'::jsonb, 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'In all the world, there is no heart for me like yours.', 'Maya Angelou', 'alex_modern', 'jordan_modern', CURRENT_TIMESTAMP),

-- Elegant Frame Template
('cccccccc-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'Isabella', 'Sebastian', 'Daughter of Mr. & Mrs. Anderson', 'Son of Mr. & Mrs. Martinez', 'elegant', true, false, '{"invitationTitle": "Elegant Frame", "labelInvitation": "Request the Honor of Your Presence", "template": "elegant"}'::jsonb, 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'The best thing to hold onto in life is each other.', 'Audrey Hepburn', 'bella_anderson', 'seb_martinez', CURRENT_TIMESTAMP);

-- Event schedules for templates
INSERT INTO event_schedules (invitation_id, event_name, location, address, event_date, start_time, end_time, order_number) VALUES

-- Classic Romance Events
('aaaaaaaa-1111-1111-1111-111111111111', 'Wedding Ceremony', 'Grand Garden', 'Beautiful Gardens, Downtown', '2026-08-20', '14:00', '15:30', 1),
('aaaaaaaa-1111-1111-1111-111111111111', 'Reception', 'Grand Garden', 'Beautiful Gardens, Downtown', '2026-08-20', '17:00', '22:00', 2),

-- Modern Minimal Event
('bbbbbbbb-2222-2222-2222-222222222222', 'CEREMONY', 'URBAN LOFT', 'Downtown District, City Center', '2026-09-05', '18:00', '20:00', 1),

-- Elegant Frame Event
('cccccccc-3333-3333-3333-333333333333', 'Wedding Ceremony', 'Royal Manor', 'Luxury Estate Gardens', '2026-10-12', '15:00', '18:00', 1);