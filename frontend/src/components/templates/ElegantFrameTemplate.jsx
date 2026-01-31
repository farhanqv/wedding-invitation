import React from 'react';

const ElegantFrameTemplate = ({ invitation }) => {
  const {
    bride_name = 'Isabella',
    groom_name = 'Sebastian',
    bride_subtitle = 'Daughter of Mr. & Mrs. Anderson',
    groom_subtitle = 'Son of Mr. & Mrs. Martinez',
    quote_text,
    quote_author,
    event_schedules = [],
    bride_instagram,
    groom_instagram,
    bride_facebook,
    groom_facebook,
  } = invitation || {};

  const mainEvent = event_schedules[0] || {
    event_date: '2026-10-12',
    event_name: 'Wedding Ceremony',
    location: 'Royal Manor',
    address: 'Luxury Estate Gardens',
    start_time: '15:00',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-amber-50 to-stone-100 flex items-center justify-center px-6 py-20">
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 opacity-[0.02]">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
               backgroundSize: '30px 30px'
             }}>
        </div>
      </div>

      {/* Main Card with Triple Border */}
      <div className="relative z-10 max-w-3xl w-full animate-fadeIn">
        {/* Outer Frame */}
        <div className="bg-white p-8 md:p-12 shadow-2xl">
          {/* Middle Frame */}
          <div className="border-4 border-double border-amber-800 p-8 md:p-12">
            {/* Inner Frame */}
            <div className="border border-amber-600 p-8 md:p-12">
              
              {/* Content */}
              <div className="text-center space-y-8">
                
                {/* Top Ornament */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-16 h-px bg-amber-700"></div>
                  <div className="text-3xl text-amber-700">❧</div>
                  <div className="w-16 h-px bg-amber-700"></div>
                </div>

                {/* Invitation Label */}
                <div>
                  <p className="text-xs tracking-[0.3em] uppercase text-amber-800 font-semibold mb-2">
                    Together with their families
                  </p>
                  <div className="w-24 h-px bg-amber-400 mx-auto"></div>
                </div>

                {/* Names */}
                <div className="space-y-6">
                  <div>
                    <h1 className="text-5xl md:text-6xl font-serif italic text-amber-950 mb-2">
                      {bride_name}
                    </h1>
                    <p className="text-sm text-amber-700">{bride_subtitle}</p>
                  </div>

                  <div className="py-4">
                    <p className="text-3xl font-serif text-amber-700">&</p>
                  </div>

                  <div>
                    <h1 className="text-5xl md:text-6xl font-serif italic text-amber-950 mb-2">
                      {groom_name}
                    </h1>
                    <p className="text-sm text-amber-700">{groom_subtitle}</p>
                  </div>
                </div>

                {/* Middle Ornament */}
                <div className="py-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-px bg-amber-400"></div>
                    <div className="text-2xl text-amber-600">✦</div>
                    <div className="w-12 h-px bg-amber-400"></div>
                  </div>
                </div>

                {/* Request */}
                <div className="max-w-lg mx-auto">
                  <p className="text-lg font-serif italic text-amber-900 leading-relaxed">
                    Request the honor of your presence at their wedding celebration
                  </p>
                </div>

                {/* Event Details */}
                <div className="space-y-6 pt-4">
                  {/* Date */}
                  <div className="space-y-2">
                    <p className="text-xs tracking-widest uppercase text-amber-600">
                      {new Date(mainEvent.event_date).toLocaleDateString('en-US', { weekday: 'long' })}
                    </p>
                    <p className="text-2xl font-serif text-amber-950">
                      {new Date(mainEvent.event_date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-amber-700">{mainEvent.start_time}</p>
                  </div>

                  {/* Small Divider */}
                  <div className="w-8 h-px bg-amber-400 mx-auto"></div>

                  {/* Location */}
                  <div className="space-y-1">
                    <p className="text-xl font-serif text-amber-950">{mainEvent.location}</p>
                    <p className="text-sm text-amber-700">{mainEvent.address}</p>
                  </div>
                </div>

                {/* Quote Section */}
                {quote_text && (
                  <div className="pt-8 border-t border-amber-200 max-w-md mx-auto">
                    <p className="text-base font-serif italic text-amber-800 leading-relaxed">
                      "{quote_text}"
                    </p>
                    {quote_author && (
                      <p className="text-xs text-amber-600 mt-2">— {quote_author}</p>
                    )}
                  </div>
                )}

                {/* Map Button */}
                {mainEvent.navigation_map_url && (
                  <div className="pt-6">
                    <a
                      href={mainEvent.navigation_map_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-8 py-3 border-2 border-amber-700 text-amber-900 hover:bg-amber-700 hover:text-white transition-all duration-300 font-semibold text-sm tracking-wide"
                    >
                      VIEW LOCATION
                    </a>
                  </div>
                )}

                {/* Social Links */}
                {(bride_instagram || groom_instagram || bride_facebook || groom_facebook) && (
                  <div className="pt-8 border-t border-amber-200">
                    <p className="text-xs tracking-widest uppercase text-amber-700 mb-4">
                      Connect with us
                    </p>
                    <div className="flex justify-center gap-4">
                      {bride_instagram && (
                        <a
                          href={`https://instagram.com/${bride_instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 border border-amber-300 hover:border-amber-700 hover:bg-amber-50 transition-all"
                        >
                          <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                      )}
                      {groom_instagram && (
                        <a
                          href={`https://instagram.com/${groom_instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 border border-amber-300 hover:border-amber-700 hover:bg-amber-50 transition-all"
                        >
                          <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </a>
                      )}
                      {bride_facebook && (
                        <a
                          href={`https://facebook.com/${bride_facebook}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 border border-amber-300 hover:border-amber-700 hover:bg-amber-50 transition-all"
                        >
                          <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </a>
                      )}
                      {groom_facebook && (
                        <a
                          href={`https://facebook.com/${groom_facebook}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 border border-amber-300 hover:border-amber-700 hover:bg-amber-50 transition-all"
                        >
                          <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Bottom Ornament */}
                <div className="pt-8">
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-16 h-px bg-amber-700"></div>
                    <div className="text-3xl text-amber-700">❧</div>
                    <div className="w-16 h-px bg-amber-700"></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-amber-700 -translate-x-2 -translate-y-2"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-700 translate-x-2 -translate-y-2"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-700 -translate-x-2 translate-y-2"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-amber-700 translate-x-2 translate-y-2"></div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { 
            opacity: 0;
            transform: scale(0.95);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ElegantFrameTemplate;