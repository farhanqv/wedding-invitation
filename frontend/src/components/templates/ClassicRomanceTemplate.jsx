import React from 'react';

const ClassicRomanceTemplate = ({ invitation }) => {
  const {
    bride_name = 'Emily',
    groom_name = 'Michael',
    bride_subtitle = 'Daughter of Mr. & Mrs. Rose',
    groom_subtitle = 'Son of Mr. & Mrs. Chen',
    quote_text = 'Love is composed of a single soul inhabiting two bodies.',
    quote_author = 'Aristotle',
    event_schedules = [],
    bride_instagram,
    groom_instagram,
    bride_facebook,
    groom_facebook,
  } = invitation || {};

  const mainEvent = event_schedules[0] || {
    event_date: '2026-08-20',
    event_name: 'Wedding Ceremony',
    location: 'Grand Garden',
    address: 'Beautiful Gardens, City',
    start_time: '14:00',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 text-9xl text-amber-600">✿</div>
        <div className="absolute top-1/4 right-20 text-7xl text-rose-400">❀</div>
        <div className="absolute bottom-20 left-1/4 text-8xl text-orange-400">✾</div>
        <div className="absolute bottom-10 right-10 text-9xl text-amber-500">❦</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        {/* Ornamental Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <div className="text-8xl mb-6 animate-float">❦</div>
          
          {/* Invitation Label */}
          <div className="mb-8">
            <div className="inline-block px-6 py-2 border-2 border-amber-600 rounded-full">
              <p className="text-amber-900 font-serif text-sm tracking-widest uppercase">
                You are Cordially Invited
              </p>
            </div>
          </div>

          {/* Names */}
          <div className="space-y-6 mb-8">
            <div>
              <h1 className="text-6xl font-serif font-bold text-amber-950 mb-2">
                {bride_name}
              </h1>
              <p className="text-amber-700 italic text-lg">{bride_subtitle}</p>
            </div>

            <div className="flex items-center justify-center gap-6 my-8">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
              <div className="text-4xl text-amber-600 font-serif">&</div>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
            </div>

            <div>
              <h1 className="text-6xl font-serif font-bold text-amber-950 mb-2">
                {groom_name}
              </h1>
              <p className="text-amber-700 italic text-lg">{groom_subtitle}</p>
            </div>
          </div>

          {/* Ornamental Divider */}
          <div className="flex items-center justify-center gap-4 my-12">
            <div className="w-24 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
            <div className="text-2xl text-rose-500">✿</div>
            <div className="w-24 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
        </div>

        {/* Quote Section */}
        {quote_text && (
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-10 mb-12 border border-amber-200 shadow-lg animate-fadeIn">
            <p className="text-2xl font-serif italic text-amber-900 text-center leading-relaxed mb-4">
              "{quote_text}"
            </p>
            {quote_author && (
              <p className="text-center text-amber-700 text-sm">— {quote_author}</p>
            )}
          </div>
        )}

        {/* Event Details */}
        <div className="bg-white rounded-3xl p-10 shadow-2xl border border-amber-100 mb-12 animate-fadeIn">
          <div className="text-center space-y-8">
            {/* Ornament */}
            <div className="text-5xl">✾</div>

            {/* Event Name */}
            <h2 className="text-3xl font-serif font-bold text-amber-950">
              {mainEvent.event_name}
            </h2>

            {/* Date */}
            <div className="space-y-2">
              <p className="text-sm text-amber-600 uppercase tracking-widest font-semibold">
                Save the Date
              </p>
              <p className="text-2xl font-serif text-amber-900">
                {new Date(mainEvent.event_date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              <p className="text-lg text-amber-700">{mainEvent.start_time}</p>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-px bg-amber-300"></div>
              <div className="text-xl text-amber-500">❀</div>
              <div className="w-16 h-px bg-amber-300"></div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <p className="text-xl font-serif font-semibold text-amber-950">
                {mainEvent.location}
              </p>
              <p className="text-amber-700">{mainEvent.address}</p>
            </div>

            {/* Map Button */}
            {mainEvent.navigation_map_url && (
              <a
                href={mainEvent.navigation_map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-amber-600 to-orange-500 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                View Location on Map →
              </a>
            )}
          </div>
        </div>

        {/* Social Links */}
        {(bride_instagram || groom_instagram || bride_facebook || groom_facebook) && (
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-amber-200 animate-fadeIn">
            <p className="text-center text-amber-800 mb-4 font-semibold">
              Follow Our Journey
            </p>
            <div className="flex justify-center gap-6">
              {bride_instagram && (
                <a
                  href={`https://instagram.com/${bride_instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 rounded-full transition-colors"
                >
                  <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="text-amber-900 text-sm font-medium">@{bride_instagram}</span>
                </a>
              )}
              {groom_instagram && (
                <a
                  href={`https://instagram.com/${groom_instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 rounded-full transition-colors"
                >
                  <svg className="w-5 h-5 text-amber-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="text-amber-900 text-sm font-medium">@{groom_instagram}</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Footer Ornament */}
        <div className="text-center mt-16 animate-fadeIn">
          <div className="text-5xl mb-4 text-amber-600">✿</div>
          <p className="text-amber-700 font-serif italic">
            We look forward to celebrating with you
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ClassicRomanceTemplate;