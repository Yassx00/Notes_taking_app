import { Check, ArrowRight, Sparkles, Layout, Tags, Search, Clock, StickyNote } from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  return (
    <>
      <style>{`
        .landing-hero-card {
          animation: float 4s ease-in-out infinite;
        }
        .landing-hero-card:nth-child(2) { animation-delay: 0.5s; }
        .landing-hero-card:nth-child(3) { animation-delay: 1s; }
        .landing-hero-card:nth-child(4) { animation-delay: 1.5s; }
        .landing-feature-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .landing-cta:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 25px rgba(232, 90, 42, 0.35) !important;
        }
        .landing-nav-link:hover { color: var(--primary) !important; }
      `}</style>

      <div style={{ background: 'var(--bg-canvas)', minHeight: '100vh' }}>
        {/* Header */}
        <header style={{
          position: 'sticky', top: 0, zIndex: 100,
          height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 48px', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-light)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px', color: 'var(--text-primary)' }}>
              Noted
            </span>
            <Check size={18} style={{ color: 'var(--primary)', strokeWidth: 3 }} />
          </div>

          <nav style={{ display: 'flex', gap: '32px' }}>
            {['Feature', 'Pricing', 'Discover', 'About'].map(link => (
              <a key={link} className="landing-nav-link" href="#" style={{
                textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '14px',
                fontWeight: 500, transition: 'color var(--transition-fast)',
              }}>{link}</a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="btn btn-ghost" style={{ fontSize: '14px', fontWeight: 500 }}>Sign in</button>
            <button className="btn btn-primary" onClick={onEnterApp} style={{
              borderRadius: 'var(--radius-full)', padding: '10px 24px', fontSize: '14px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              Try now <ArrowRight size={16} />
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section style={{
          display: 'flex', alignItems: 'center', maxWidth: '1200px', margin: '0 auto',
          padding: '80px 48px 60px', gap: '60px',
        }}>
          {/* Left */}
          <div style={{ flex: '1 1 55%' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--primary-light)', color: 'var(--primary)',
              padding: '8px 18px', borderRadius: 'var(--radius-full)', fontSize: '13px', fontWeight: 600,
              marginBottom: '24px',
            }}>
              <Sparkles size={14} /> Your productivity companion
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: '56px', lineHeight: 1.1,
              fontWeight: 800, color: 'var(--text-primary)', marginBottom: '20px',
            }}>
              Note taking,<br />
              made <span style={{ color: 'var(--primary)' }}>simple</span>
            </h1>

            <p style={{
              color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '480px',
              lineHeight: 1.7, marginBottom: '32px',
            }}>
              Organize your thoughts, ideas, and plans in one beautiful space.
              Built for clarity, designed for delight.
            </p>

            <button className="landing-cta btn btn-primary" onClick={onEnterApp} style={{
              padding: '16px 32px', fontSize: '16px', borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-primary)', display: 'flex', alignItems: 'center', gap: '10px',
              fontWeight: 600, transition: 'all var(--transition-base)',
            }}>
              Start taking notes <ArrowRight size={18} />
            </button>

            <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '16px', display: 'flex', gap: '20px' }}>
              <span>✓ Free to use</span>
              <span>✓ No sign-up required</span>
              <span>✓ Works offline</span>
            </p>
          </div>

          {/* Right - Floating Cards */}
          <div style={{ flex: '1 1 45%', position: 'relative', minHeight: '420px' }}>
            {/* Card 1 - Web design */}
            <div className="landing-hero-card" style={{
              position: 'absolute', top: '10px', right: '40px', width: '220px',
              background: '#FFF', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
              padding: '18px', transform: 'rotate(-3deg)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E85A2A' }} />
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>Web Design</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '10px' }}>Web design</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={10} color="#fff" />
                  </div>
                  Study CSS Grid
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1.5px solid var(--border-medium)' }} />
                  Practice Flexbox
                </div>
              </div>
            </div>

            {/* Card 2 - Plan your day */}
            <div className="landing-hero-card" style={{
              position: 'absolute', top: '120px', left: '10px', width: '230px',
              background: '#F0FFF0', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
              padding: '18px', transform: 'rotate(2deg)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4CAF50' }} />
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>Daily Planner</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '6px' }}>Plan your day</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Monday
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span>• Morning exercise</span>
                <span>• Review emails</span>
                <span>• Team standup</span>
              </div>
            </div>

            {/* Card 3 - Write Notes */}
            <div className="landing-hero-card" style={{
              position: 'absolute', bottom: '30px', right: '20px', width: '200px',
              background: '#FFF', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
              padding: '18px', transform: 'rotate(4deg)',
            }}>
              <StickyNote size={18} style={{ color: 'var(--primary)', marginBottom: '8px' }} />
              <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '6px' }}>Write Notes</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Capture ideas quickly. Review and organize weekly.
              </div>
            </div>

            {/* Tag chips */}
            <div className="landing-hero-card" style={{
              position: 'absolute', bottom: '10px', left: '40px',
              display: 'flex', gap: '6px',
            }}>
              <span style={{
                padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px',
                fontWeight: 500, background: 'rgba(139,92,246,0.12)', color: '#8B5CF6',
              }}>#ideas</span>
              <span style={{
                padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px',
                fontWeight: 500, background: 'rgba(59,130,246,0.12)', color: '#3B82F6',
              }}>#study</span>
            </div>

            {/* Connecting line decoration (SVG) */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <path d="M 200 80 C 200 200, 160 200, 140 200" stroke="var(--primary)" strokeWidth="1.5"
                fill="none" opacity="0.2" strokeDasharray="4 4" />
              <path d="M 240 260 C 300 300, 240 340, 260 360" stroke="var(--primary)" strokeWidth="1.5"
                fill="none" opacity="0.2" strokeDasharray="4 4" />
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section style={{
          background: '#F5F1EB', padding: '80px 48px',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '32px',
            textAlign: 'center', marginBottom: '48px', color: 'var(--text-primary)',
          }}>
            Everything you need
          </h2>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px', maxWidth: '960px', margin: '0 auto',
          }}>
            {[
              { icon: <Layout size={24} />, title: 'Multiple Views', desc: 'Grid, canvas, and planner views to organize notes your way.' },
              { icon: <Tags size={24} />, title: 'Categories & Tags', desc: 'Organize with custom categories and color-coded tags.' },
              { icon: <Search size={24} />, title: 'Instant Search', desc: 'Find any note instantly with powerful full-text search.' },
              { icon: <Clock size={24} />, title: 'Auto-Save', desc: 'Never lose your work. Notes save automatically as you type.' },
            ].map((feat, i) => (
              <div key={i} className="landing-feature-card" style={{
                background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '32px',
                boxShadow: 'var(--shadow-sm)', transition: 'all var(--transition-base)', cursor: 'default',
              }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary-light)',
                  color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', marginBottom: '8px' }}>
                  {feat.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          padding: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px',
        }}>
          Built with ♥ for productive minds
        </footer>
      </div>
    </>
  );
}
