import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-amber-900">
              Forever<span className="text-rose-500 mx-1">♥</span>Yours
            </Link>
            <div className="flex items-center gap-8">
              <a href="#features" className="text-amber-900 hover:text-rose-600 transition-colors">
                Features
              </a>
              <a href="#templates" className="text-amber-900 hover:text-rose-600 transition-colors">
                Templates
              </a>
              <Link 
                to="/login" 
                className="px-6 py-2 border-2 border-amber-600 text-amber-900 rounded-full hover:bg-amber-600 hover:text-white transition-all"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div className="space-y-8 animate-fadeIn">
              <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-sm font-medium text-amber-900">
                ✨ No Design Skills Required
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-amber-950 leading-tight">
                Create Beautiful
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-rose-500 to-orange-500">
                  Wedding Invitations
                </span>
                In Minutes
              </h1>

              <p className="text-xl text-amber-800 leading-relaxed">
                Design personalized wedding invitations with our intuitive platform. 
                Start creating immediately, no registration required.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/create"
                  className="px-8 py-4 bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-full font-semibold hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
                >
                  Start Creating Free →
                </Link>
                <a
                  href="#templates"
                  className="px-8 py-4 border-2 border-amber-600 text-amber-900 rounded-full font-semibold hover:bg-amber-50 transition-all text-center"
                >
                  Browse Templates
                </a>
              </div>
            </div>

            {/* Hero Preview Card */}
            <div className="relative animate-fadeIn">
              <div className="bg-white rounded-3xl shadow-2xl p-12 transform hover:scale-105 transition-transform duration-500 relative overflow-hidden">
                {/* Decorative gradient */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-amber-100 to-rose-100 opacity-60"></div>
                
                {/* Card Content */}
                <div className="relative z-10 text-center space-y-6">
                  <div className="text-6xl">✿</div>
                  <div className="space-y-2">
                    <h3 className="text-4xl font-serif font-bold text-amber-950">
                      Sarah & James
                    </h3>
                    <div className="w-20 h-0.5 bg-amber-600 mx-auto"></div>
                    <p className="text-lg text-amber-700 tracking-widest font-serif italic">
                      June 15, 2026
                    </p>
                  </div>
                </div>

                {/* Live Preview Badge */}
                <div className="absolute top-6 right-6 px-4 py-2 bg-rose-400 text-white rounded-full text-sm font-medium">
                  Live Preview
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-sm font-medium text-amber-900 mb-4">
              Everything You Need
            </div>
            <h2 className="text-4xl font-serif font-bold text-amber-950 mb-4">
              Simple Yet Powerful
            </h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              All the tools you need to create a perfect invitation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards */}
            {[
              {
                icon: '🎨',
                title: 'Beautiful Templates',
                description: 'Choose from professionally designed templates for every style'
              },
              {
                icon: '⚡',
                title: 'Instant Preview',
                description: 'See your changes in real-time as you create'
              },
              {
                icon: '📱',
                title: 'Mobile Friendly',
                description: 'Perfect display on all devices and screen sizes'
              },
              {
                icon: '🎭',
                title: 'Full Customization',
                description: 'Personalize colors, fonts, photos, and content'
              },
              {
                icon: '📊',
                title: 'RSVP Tracking',
                description: 'Manage guest list and track responses easily'
              },
              {
                icon: '🔗',
                title: 'Easy Sharing',
                description: 'Share via link, WhatsApp, email, or social media'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-amber-50 to-rose-50 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-amber-100"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-serif font-semibold text-amber-950 mb-3">
                  {feature.title}
                </h3>
                <p className="text-amber-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-20 px-6 bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-white rounded-full text-sm font-medium text-amber-900 mb-4">
              Ready to Use
            </div>
            <h2 className="text-4xl font-serif font-bold text-amber-950 mb-4">
              Beautiful Templates
            </h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              Hand-crafted designs for your perfect day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Template Cards */}
            {[
              {
                name: 'Classic Romance',
                description: 'Timeless elegance with floral accents',
                template: 'classic',
                previewId: 'aaaaaaaa-1111-1111-1111-111111111111',
                preview: (
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 h-96 flex flex-col items-center justify-center p-8">
                    <div className="text-5xl mb-4">❦</div>
                    <div className="text-3xl font-serif font-bold text-amber-950 text-center">
                      Emily & Michael
                    </div>
                    <div className="w-20 h-0.5 bg-amber-600 my-4"></div>
                    <div className="text-sm text-amber-700 tracking-widest font-serif">
                      AUGUST 20, 2026
                    </div>
                  </div>
                )
              },
              {
                name: 'Modern Minimal',
                description: 'Clean and contemporary design',
                template: 'modern',
                previewId: 'bbbbbbbb-2222-2222-2222-222222222222',
                preview: (
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 h-96 flex flex-col items-center justify-center p-8 text-white">
                    <div className="text-4xl font-bold tracking-tight">ALEX</div>
                    <div className="text-6xl font-serif my-4 opacity-70">&</div>
                    <div className="text-4xl font-bold tracking-tight">JORDAN</div>
                    <div className="text-xs tracking-widest mt-6 opacity-80">
                      SEPTEMBER 5, 2026
                    </div>
                  </div>
                )
              },
              {
                name: 'Elegant Frame',
                description: 'Sophisticated with refined details',
                template: 'elegant',
                previewId: 'cccccccc-3333-3333-3333-333333333333',
                preview: (
                  <div className="bg-white h-96 flex items-center justify-center p-8">
                    <div className="border-4 border-amber-600 p-8 text-center">
                      <div className="text-3xl font-serif italic text-amber-950">
                        Isabella & Sebastian
                      </div>
                      <div className="text-sm text-amber-700 mt-4 tracking-wider">
                        OCTOBER 12, 2026
                      </div>
                    </div>
                  </div>
                )
              }
            ].map((template, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                {/* Preview Image with Hover Overlay */}
                <div className="relative overflow-hidden cursor-pointer">
                  {template.preview}
                  
                  {/* Hover Overlay */}
                  <Link
                    to={`/template/${template.previewId}`}
                    className="absolute inset-0 bg-gradient-to-br from-amber-900/90 to-rose-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4"
                  >
                    <div className="text-white text-center space-y-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-2xl font-serif font-bold">Preview Template</p>
                      <p className="text-sm text-amber-100">Click to see full design</p>
                    </div>
                  </Link>
                </div>

                {/* Template Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-serif font-semibold text-amber-950">
                    {template.name}
                  </h3>
                  <p className="text-amber-700">
                    {template.description}
                  </p>
                  
                  <div className="flex gap-3">
                    <Link
                      to={`/create?template=${template.template}`}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all"
                    >
                      Use This
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-amber-900 to-rose-900 text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold">
            Ready to Create Your Invitation?
          </h2>
          <p className="text-xl text-amber-100">
            Start designing your perfect wedding invitation today. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/create"
              className="px-10 py-4 bg-white text-amber-900 rounded-full font-bold hover:shadow-2xl hover:-translate-y-1 transition-all text-center"
            >
              Create Free Invitation
            </Link>
            <Link
              to="/templates"
              className="px-10 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white/10 transition-all text-center"
            >
              View All Templates
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-white">
                Forever♥Yours
              </h3>
              <p className="text-amber-200 text-sm">
                Creating beautiful memories, one invitation at a time.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#templates" className="hover:text-white transition-colors">Templates</a></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-amber-800 text-center text-sm text-amber-300">
            <p>© 2026 ForeverYours. Made with ♥ for couples everywhere.</p>
          </div>
        </div>
      </footer>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;