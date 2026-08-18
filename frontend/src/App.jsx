import "./App.css";

function App() {
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="brand">
          <img src="/WEB-LOGO-removebg.png" alt="Track Your Application" />
          <span>Track<span>Your</span>Application</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-nav">Login</button>
          <button className="signup-nav">Get Started</button>
        </div>
      </nav>


      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="badge">
            Track every application in one place
          </div>

          <h1>
            <p className="text">Never Lose Track of Your</p>
            <span> Job Applications.</span>
          </h1>

          <p>
            Organize your job applications, track their progress,
            manage deadlines and stay on top of your career journey —
            all from one simple dashboard.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start Tracking →
            </button>

            <button className="secondary-btn">
              Explore Features
            </button>
          </div>

          <div className="trusted">
            <div className="avatars">
              <div>A</div>
              <div>R</div>
              <div>S</div>
              <div>K</div>
            </div>

            <div>
              <strong>Stay organized</strong>
              <p>and focus on getting hired.</p>
            </div>
          </div>

        </div>


        {/* Dashboard Illustration */}
        <div className="hero-dashboard">

          <div className="dashboard-card">

            <div className="dashboard-header">
              <div>
                <small>Good morning!</small>
                <h3>Application Overview</h3>
              </div>

              <div className="profile-circle">
                A
              </div>
            </div>

            <div className="stats">

              <div className="stat-card">
                <span>Total</span>
                <strong>24</strong>
              </div>

              <div className="stat-card">
                <span>Applied</span>
                <strong>12</strong>
              </div>

              <div className="stat-card">
                <span>Interviews</span>
                <strong>6</strong>
              </div>

              <div className="stat-card">
                <span>Offers</span>
                <strong>2</strong>
              </div>

            </div>

            <div className="applications">

              <div className="application-title">
                <h4>Recent Applications</h4>
                <span>View all</span>
              </div>

              <div className="application">
                <div className="company-icon">G</div>

                <div className="company-info">
                  <strong>Software Engineer</strong>
                  <small>Technology Company</small>
                </div>

                <span className="status interview">
                  Interview
                </span>
              </div>

              <div className="application">
                <div className="company-icon">M</div>

                <div className="company-info">
                  <strong>Frontend Developer</strong>
                  <small>Software Company</small>
                </div>

                <span className="status applied">
                  Applied
                </span>
              </div>

              <div className="application">
                <div className="company-icon">A</div>

                <div className="company-info">
                  <strong>React Developer</strong>
                  <small>Startup</small>
                </div>

                <span className="status pending">
                  Pending
                </span>
              </div>

            </div>

          </div>

          <div className="floating-card">
            <span>Applications this month</span>
            <strong>+18%</strong>
            <div className="mini-chart">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>

        </div>

      </section>


      {/* Features */}
      <section className="features" id="features">

        <div className="section-heading">
          <span>FEATURES</span>
          <h2>Everything you need to stay organized</h2>
          <p>
            Manage your entire application journey without
            spreadsheets or messy notes.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Track Applications</h3>
            <p>
              Keep all your applications organized and
              know exactly where each one stands.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">◷</div>
            <h3>Never Miss a Deadline</h3>
            <p>
              Keep track of important dates, interviews
              and follow-ups in one place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">▣</div>
            <h3>Smart Dashboard</h3>
            <p>
              Get a clear overview of your applications
              with useful statistics and insights.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>Track Your Progress</h3>
            <p>
              Understand your job search progress and
              make better decisions.
            </p>
          </div>

        </div>

      </section>


      {/* How it works */}
      <section className="how-section" id="how-it-works">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Start tracking in three simple steps</h2>
        </div>

        <div className="steps">

          <div className="step">
            <div className="step-number">01</div>
            <h3>Create an account</h3>
            <p>
              Sign up and create your personal application
              tracking workspace.
            </p>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <h3>Add applications</h3>
            <p>
              Add companies, positions, dates and current
              application status.
            </p>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <h3>Track your journey</h3>
            <p>
              Update your applications and watch your
              progress from your dashboard.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta">

        <div>
          <span>READY TO GET STARTED?</span>

          <h2>
            Take control of your
            <br />
            job search today.
          </h2>

          <p>
            Stop worrying about where you applied.
            Start tracking everything in one place.
          </p>

          <button>
            Create Your Free Account →
          </button>
        </div>

      </section>


      {/* Footer */}
      <footer>
        <div className="footer-brand">
          <img src="/WEB-LOGO-removebg.png" alt="Logo" />
          <strong>Track Your Application</strong>
        </div>

        <p>
          © 2026 Track Your Application. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;