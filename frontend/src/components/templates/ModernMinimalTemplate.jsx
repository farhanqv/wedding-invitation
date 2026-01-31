import React from 'react';

const ModernMinimalTemplate = ({ invitation }) => {
  const {
    bride_name = 'ALEX',
    groom_name = 'JORDAN',
    bride_subtitle = '',
    groom_subtitle = '',
    quote_text,
    quote_author,
    event_schedules = [],
    bride_instagram,
    groom_instagram,
  } = invitation || {};

  const mainEvent = event_schedules[0] || {
    event_date: '2026-09-05',
    event_name: 'CEREMONY',
    location: 'URBAN LOFT',
    address: 'Downtown District',
    start_time: '18:00',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Geometric Background Pattern */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `
                 linear-gradient(45deg, transparent 48%, white 49%, white 51%, transparent 52%),
                 linear-gradient(-45deg, transparent 48%, white 49%, white 51%, transparent 52%)
               `,
               backgroundSize: '50px 50px'
             }}>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full text-center space-y-12 animate-fadeIn">
          
          {/* Minimalist Label */}
          <div className="space-y-4">
            <div className="w-px h-12 bg-white/30 mx-auto"></div>
            <p className="text-xs tracking-[0.3em] uppercase text-white/70 font-light">
              Wedding Invitation
            </p>
            <div className="w-px h-12 bg-white/30 mx-auto"></div>
          </div>

          {/* Names - Bold Typography */}
          <div className="space-y-8">
            <div className="overflow-hidden">
              <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none animate-slideUp">
                {bride_name.toUpperCase()}
              </h1>
            </div>

            <div className="flex items-center justify-center gap-8">
              <div className="w-16 h-px bg-white/20"></div>
              <div className="text-6xl font-serif text-white/40">&</div>
              <div className="w-16 h-px bg-white/20"></div>
            </div>

            <div className="overflow-hidden">
              <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-none animate-slideUp delay-200">
                {groom_name.toUpperCase()}
              </h1>
            </div>
          </div>

          {/* Subtitles */}
          {(bride_subtitle || groom_subtitle) && (
            <div className="space-y-2 text-white/60 text-sm">
              {bride_subtitle && <p>{bride_subtitle}</p>}
              {groom_subtitle && <p>{groom_subtitle}</p>}
            </div>
          )}

          {/* Quote */}
          {quote_text && (
            <div className="max-w-md mx-auto pt-8 border-t border-white/10">
              <p className="text-lg font-light italic text-white/80 leading-relaxed">
                "{quote_text}"
              </p>
              {quote_author && (
                <p className="text-xs text-white/50 mt-3 tracking-wider">— {quote_author}</p>
              )}
            </div>
          )}

          {/* Event Details - Grid Layout */}
          <div className="grid md:grid-cols-2 gap-8 pt-12 max-w-lg mx-auto">
            {/* Date */}
            <div className="space-y-3 border-l border-white/20 pl-6">
              <p className="text-xs tracking-widest uppercase text-white/50">Date</p>
              <p className="text-xl font-light">
                {new Date(mainEvent.event_date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>

            {/* Time */}
            <div className="space-y-3 border-l border-white/20 pl-6">
              <p className="text-xs tracking-widest uppercase text-white/50">Time</p>
              <p className="text-xl font-light">{mainEvent.start_time}</p>
            </div>

            {/* Location */}
            <div className="space-y-3 border-l border-white/20 pl-6 md:col-span-2">
              <p className="text-xs tracking-widest uppercase text-white/50">Location</p>
              <p className="text-xl font-light">{mainEvent.location}</p>
              <p className="text-sm text-white/60 font-light">{mainEvent.address}</p>
            </div>
          </div>

          {/* Action Button */}
          {mainEvent.navigation_map_url && (
            <div className="pt-8">
              <a
                href={mainEvent.navigation_map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 hover:bg-white/90 transition-all duration-300"
              >
                <span className="text-sm tracking-widest uppercase font-semibold">Get Directions</span>
                <svg 
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          )}

          {/* Social Links */}
          {(bride_instagram || groom_instagram) && (
            <div className="pt-12 border-t border-white/10">
              <div className="flex justify-center gap-6">
                {bride_instagram && (
                  <a
                    href={`https://instagram.com/${bride_instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {groom_instagram && (
                  <a
                    href={`https://instagram.com/${groom_instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Bottom Line */}
          <div className="pt-16">
            <div className="w-px h-16 bg-white/20 mx-auto"></div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 0.8s ease-out forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default ModernMinimalTemplate;