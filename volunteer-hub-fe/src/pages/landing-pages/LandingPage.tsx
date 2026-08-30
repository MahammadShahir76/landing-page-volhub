import React, { useState } from 'react';
import heroBg from '../../assets/hero_bg.jpg';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000); // Reset after 5s
    }
  };

  return (
    <div className="volhub-landing">
      {/* Navbar */}
      <header className="vh-header">
        <div className="volhub-container vh-navbar">
          <a href="#" className="vh-logo" id="nav-logo">
            {/* Hand/Heart shaped styled SVG icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#0d3c97" stroke="#0d3c97"/>
            </svg>
            Volunteer<span>Hub</span>
          </a>

          {/* Nav Links */}
          <nav>
            <ul className="vh-nav-links" style={{ display: mobileMenuOpen ? 'flex' : undefined }}>
              <li><a href="#initiatives" onClick={() => setMobileMenuOpen(false)}>Events</a></li>
              <li><a href="#programs" onClick={() => setMobileMenuOpen(false)}>Campaigns</a></li>
              <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a></li>
              <li><a href="#impact" onClick={() => setMobileMenuOpen(false)}>Impact</a></li>
            </ul>
          </nav>

          {/* Action buttons */}
          <div className="vh-nav-actions">
            <button className="vh-btn-login" id="btn-login">Login</button>
            <button className="vh-btn-join" id="btn-join-volunteer">Join as Volunteer</button>
            
            {/* Mobile menu toggle */}
            <button 
              className="vh-mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span style={{ transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
              <span style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
              <span style={{ transform: mobileMenuOpen ? 'rotate(-45deg) translate(7px, -7px)' : 'none' }}></span>
            </button>
          </div>
        </div>

        {/* Mobile menu panel dropdown */}
        {mobileMenuOpen && (
          <div className="vh-mobile-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '20px 24px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            gap: '16px',
            position: 'absolute',
            width: '100%',
            left: 0,
            zIndex: 99
          }}>
            <a href="#initiatives" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, padding: '8px 0' }}>Events</a>
            <a href="#programs" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, padding: '8px 0' }}>Campaigns</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, padding: '8px 0' }}>About Us</a>
            <a href="#impact" onClick={() => setMobileMenuOpen(false)} style={{ fontWeight: 600, padding: '8px 0' }}>Impact</a>
            <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '8px 0' }} />
            <button className="vh-btn-login" style={{ textAlign: 'left', padding: '10px 0' }}>Login</button>
            <button className="vh-btn-join" style={{ width: '100%' }}>Join as Volunteer</button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="vh-hero" style={{ backgroundImage: `url(${heroBg})` }} id="hero-section">
        <div className="volhub-container vh-hero-content">
          <h1 className="vh-hero-title">Uniting People for Greater Good</h1>
          <p className="vh-hero-subtitle">
            Join hands with thousands of volunteers to create lasting impactful communities worldwide. Every small act of kindness ripples out.
          </p>
          <div className="vh-hero-buttons">
            <button className="vh-btn-primary" id="btn-hero-find">Find Initiatives</button>
            <button className="vh-btn-secondary" id="btn-hero-donate">Donate Now</button>
          </div>
        </div>
      </section>

      {/* Core Initiatives Section */}
      <section className="vh-section" id="initiatives">
        <div className="volhub-container">
          <div className="vh-section-header">
            <h2 className="vh-section-title">Core Volunteer Initiatives</h2>
            <p className="vh-section-subtitle">
              Join an evergreen program near you and start making a difference today.
            </p>
          </div>

          <div className="vh-initiatives-grid">
            {/* Card 1: Environment */}
            <div className="vh-card">
              <div className="vh-card-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80" 
                  alt="Environmental Conservation" 
                  className="vh-card-img"
                />
                <span className="vh-badge env">Environment</span>
              </div>
              <div className="vh-card-content">
                <h3 className="vh-card-title">Environmental Restoration</h3>
                <p className="vh-card-desc">
                  Foster greener communities by planting trees, supporting community gardens, and organizing cleaning drives to preserve nature.
                </p>
                <div className="vh-card-meta">Universal Action • Year-Round</div>
                <div className="vh-card-footer">
                  <a href="#" className="vh-card-link">
                    Join Initiative <span>&rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Welfare */}
            <div className="vh-card">
              <div className="vh-card-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80" 
                  alt="Community Welfare" 
                  className="vh-card-img"
                />
                <span className="vh-badge welfare">Welfare</span>
              </div>
              <div className="vh-card-content">
                <h3 className="vh-card-title">Community Welfare & Support</h3>
                <p className="vh-card-desc">
                  Support local shelters, run food distributions, and facilitate blood donation camps to assist families and individuals in need.
                </p>
                <div className="vh-card-meta">Resource Sharing • As Needed</div>
                <div className="vh-card-footer">
                  <a href="#" className="vh-card-link">
                    Help Out <span>&rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Education */}
            <div className="vh-card">
              <div className="vh-card-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80" 
                  alt="Education & Mentorship" 
                  className="vh-card-img"
                />
                <span className="vh-badge edu">Education</span>
              </div>
              <div className="vh-card-content">
                <h3 className="vh-card-title">Skill Sharing & Tutoring</h3>
                <p className="vh-card-desc">
                  Empower youth and adults alike through computer literacy workshops, English tutoring, and leadership mentoring programs.
                </p>
                <div className="vh-card-meta">Mentorship • Weekly</div>
                <div className="vh-card-footer">
                  <a href="#" className="vh-card-link">
                    Become a Mentor <span>&rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ongoing Programs Section (Active Campaigns replacement) */}
      <section className="vh-section vh-section-bg" id="programs">
        <div className="volhub-container">
          <div className="vh-section-header">
            <h2 className="vh-section-title">Active Program Priorities</h2>
            <p className="vh-section-subtitle">
              Ongoing areas requiring support. Join these evergreen efforts to keep our community resilient.
            </p>
          </div>

          <div className="vh-programs-layout">
            {/* Left Large Card */}
            <div className="vh-large-card">
              <div className="vh-large-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1594897030264-ab7d87efc473?auto=format&fit=crop&w=800&q=80" 
                  alt="Emergency Response Fund" 
                  className="vh-large-img"
                />
                <span className="vh-large-badge">Urgent Relief</span>
              </div>
              <div className="vh-large-content">
                <h3 className="vh-large-title">Standing Emergency Relief Fund</h3>
                <p className="vh-large-desc">
                  Our standing relief network provides immediate food, clothing, shelter, and medical kits to families hit by sudden natural disasters. Your contribution keeps our warehouse stocked and logistics ready to launch at a moment's notice.
                </p>
                <div className="vh-large-status">
                  <span className="vh-status-label">Operational Status</span>
                  <span className="vh-status-val">Fully Stocked & Ready</span>
                </div>
                <button className="vh-btn-large-cta" id="btn-support-relief">Support Relief Efforts</button>
              </div>
            </div>

            {/* Right Column Stack */}
            <div className="vh-small-cards-column">
              {/* Small Card 1 */}
              <div className="vh-small-card">
                <div className="vh-small-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=400&q=80" 
                    alt="Nutrition Drive" 
                    className="vh-small-img"
                  />
                </div>
                <div className="vh-small-content">
                  <div>
                    <h4 className="vh-small-title">Community Food Security</h4>
                    <p className="vh-small-desc">
                      Stocking community kitchens and food shelves to ensure no local family goes hungry.
                    </p>
                  </div>
                  <div className="vh-small-footer">
                    <span className="vh-small-meta">Sustained Drive</span>
                    <a href="#" className="vh-small-link">
                      Learn More <span>&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Small Card 2 */}
              <div className="vh-small-card">
                <div className="vh-small-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=80" 
                    alt="Youth Mentorship" 
                    className="vh-small-img"
                  />
                </div>
                <div className="vh-small-content">
                  <div>
                    <h4 className="vh-small-title">Youth Mentorship Network</h4>
                    <p className="vh-small-desc">
                      Providing free educational resources, leadership workshops, and study supplies for kids.
                    </p>
                  </div>
                  <div className="vh-small-footer">
                    <span className="vh-small-meta">Youth Empowerment</span>
                    <a href="#" className="vh-small-link">
                      Learn More <span>&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Section (Stats) */}
      <section className="vh-impact-section" id="impact">
        <div className="volhub-container">
          <div className="vh-section-header" style={{ marginBottom: '48px' }}>
            <h2 className="vh-section-title">Our Collective Impact</h2>
            <p className="vh-section-subtitle">
              Together, we are building stronger, more resilient communities. Here is what we have accomplished so far.
            </p>
          </div>

          <div className="vh-stats-grid">
            <div className="vh-stat-item">
              <span className="vh-stat-number">5k+</span>
              <span className="vh-stat-label">Active Volunteers</span>
            </div>
            <div className="vh-stat-item">
              <span className="vh-stat-number">200+</span>
              <span className="vh-stat-label">Projects Supported</span>
            </div>
            <div className="vh-stat-item">
              <span className="vh-stat-number">10k+</span>
              <span className="vh-stat-label">Actions Completed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="vh-footer">
        <div className="volhub-container">
          <div className="vh-footer-grid">
            {/* Col 1 */}
            <div className="vh-footer-info">
              <div className="vh-footer-logo">
                Volunteer<span>Hub</span>
              </div>
              <p className="vh-footer-desc">
                Empowering communities through collective volunteer actions, dedicated initiatives, and sustained resources.
              </p>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="vh-footer-column-title">Company</h4>
              <ul className="vh-footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h4 className="vh-footer-column-title">Legal</h4>
              <ul className="vh-footer-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div className="vh-footer-newsletter">
              <h4 className="vh-footer-column-title">Stay Updated</h4>
              <p style={{ fontSize: '14px', margin: '0 0 8px 0' }}>Subscribe to our monthly newsletter for stories and news.</p>
              
              {subscribed ? (
                <div style={{ color: '#0f9d58', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Subscribed successfully!
                </div>
              ) : (
                <form className="vh-newsletter-form" onSubmit={handleSubscribe}>
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="vh-newsletter-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="vh-btn-subscribe">Subscribe</button>
                </form>
              )}

              {/* Social icons */}
              <div className="vh-social-links">
                <a href="#" className="vh-social-icon" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="vh-social-icon" aria-label="Twitter">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
                <a href="#" className="vh-social-icon" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="vh-footer-bottom">
            <p>&copy; 2026 Helping Hands Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
