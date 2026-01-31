import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPublicInvitation } from '../api/publicApi';

// Import template components
import ClassicRomanceTemplate from '../components/templates/ClassicRomanceTemplate';
import ModernMinimalTemplate from '../components/templates/ModernMinimalTemplate';
import ElegantFrameTemplate from '../components/templates/ElegantFrameTemplate';

const TemplateExample = () => {
  const { id } = useParams();
  const [invitation, setInvitation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInvitation = async () => {
      try {
        setLoading(true);
        // Use publicApi instead of axios
        const data = await getPublicInvitation(id);
        setInvitation(data);
        setError(null);
      } catch (err) {
        console.error('Failed to load invitation:', err);
        setError(err.message || 'Failed to load invitation');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInvitation();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">❀</div>
          <p className="text-amber-800">Loading invitation...</p>
        </div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Invitation not found'}</p>
          <Link to="/" className="text-amber-600 hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  // Determine which template to render based on invitation_id or theme
  const renderTemplate = () => {
    // Check by specific invitation_id FIRST (for template previews)
    if (id === 'aaaaaaaa-1111-1111-1111-111111111111') {
      return <ClassicRomanceTemplate invitation={invitation} />;
    } else if (id === 'bbbbbbbb-2222-2222-2222-222222222222') {
      return <ModernMinimalTemplate invitation={invitation} />;
    } else if (id === 'cccccccc-3333-3333-3333-333333333333') {
      return <ElegantFrameTemplate invitation={invitation} />;
    }
    
    // Fallback: check by theme field
    const theme = invitation.theme || invitation.settings?.template;
    if (theme === 'classic') {
      return <ClassicRomanceTemplate invitation={invitation} />;
    } else if (theme === 'modern') {
      return <ModernMinimalTemplate invitation={invitation} />;
    } else if (theme === 'elegant') {
      return <ElegantFrameTemplate invitation={invitation} />;
    }
    
    // Default: use the original detailed template view
    return <DefaultTemplateView invitation={invitation} />;
  };

  return renderTemplate();
};

// Default template view (the original design with tabs)
const DefaultTemplateView = ({ invitation }) => {
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-amber-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-serif font-bold text-amber-900">
            Forever<span className="text-rose-500 mx-1">♥</span>Yours
          </Link>
          <div className="flex gap-4">
            <Link
              to="/create"
              className="px-6 py-2 bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Create Your Own
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl text-rose-400">✿</div>
          <div className="absolute bottom-10 right-10 text-9xl text-amber-400">❀</div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          {/* Ornament */}
          <div className="text-7xl animate-pulse">❦</div>

          {/* Names */}
          <div className="space-y-4">
            <h1 className="text-6xl font-serif font-bold text-amber-950">
              {invitation.bride_name}
              <span className="block text-5xl text-rose-500 my-4 font-light">&</span>
              {invitation.groom_name}
            </h1>
            
            {(invitation.bride_subtitle || invitation.groom_subtitle) && (
              <div className="flex justify-center gap-8 text-amber-700">
                {invitation.bride_subtitle && (
                  <div className="text-center">
                    <p className="text-sm italic">{invitation.bride_subtitle}</p>
                  </div>
                )}
                {invitation.groom_subtitle && (
                  <div className="text-center">
                    <p className="text-sm italic">{invitation.groom_subtitle}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-24 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
            <div className="text-2xl text-amber-600">✿</div>
            <div className="w-24 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>

          {/* Date */}
          {invitation.event_schedules && invitation.event_schedules.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-amber-600 uppercase tracking-widest font-semibold">
                Save the Date
              </p>
              <p className="text-2xl font-serif text-amber-900">
                {new Date(invitation.event_schedules[0].event_date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}

          {/* Social Links */}
          {(invitation.bride_instagram || invitation.groom_instagram) && (
            <div className="flex justify-center gap-6 pt-4">
              {invitation.bride_instagram && (
                <a
                  href={`https://instagram.com/${invitation.bride_instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-rose-500 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              )}
              {invitation.groom_instagram && (
                <a
                  href={`https://instagram.com/${invitation.groom_instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-rose-500 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Placeholder for more content */}
      <div className="text-center py-20">
        <p className="text-amber-700">Complete invitation details coming soon...</p>
      </div>
    </div>
  );
};

export default TemplateExample;