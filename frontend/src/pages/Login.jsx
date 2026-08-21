import { useState } from "react";
import "../styles/Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">

      {/* Left Section */}
      <div className="login-left">

        <div className="login-brand">
          <img
            src="/WEB-LOGO-removebg.png"
            alt="Track Your Application"
          />

          <span>
            Track<span>Your</span>Application
          </span>
        </div>

        <div className="login-intro">
          <span className="login-badge">
            JOB APPLICATION TRACKER
          </span>

          <h1>
            Stay organized.
            <br />
            <span>Get hired.</span>
          </h1>

          <p>
            Keep track of every job application,
            interview and opportunity in one simple
            dashboard.
          </p>
        </div>

        <div className="login-stats">

          <div>
            <strong>24</strong>
            <span>Applications</span>
          </div>

          <div>
            <strong>06</strong>
            <span>Interviews</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Offers</span>
          </div>

        </div>

      </div>


      {/* Right Section */}
      <div className="login-right">

        <div className="login-card">

          <div className="login-heading">

            <span>WELCOME BACK</span>

            <h2>Sign in to your account</h2>

            <p>
              Enter your details to continue.
            </p>

          </div>


          <form>

            {/* Email */}

            <div className="input-group">

              <label>Email address</label>

              <input
                type="email"
                placeholder="you@example.com"
              />

            </div>


            {/* Password */}

            <div className="input-group">

              <div className="password-label">

                <label>Password</label>

                <button type="button">
                  Forgot password?
                </button>

              </div>

              <div className="password-input">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>


            {/* Remember */}

            <label className="remember">

              <input type="checkbox" />

              <span>Remember me</span>

            </label>


            {/* Login */}

            <button
              type="submit"
              className="login-button"
            >
              Sign in →
            </button>

          </form>


          <div className="divider">
            <span></span>
            <p>OR</p>
            <span></span>
          </div>


          {/* Google */}

          <button className="google-button">
            <span><img src="/google_logo.png" alt="" /></span>
            Continue with Google
          </button>


          <p className="signup-link">
            Don't have an account?
            <a href="/signup">
              Create account
            </a>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;