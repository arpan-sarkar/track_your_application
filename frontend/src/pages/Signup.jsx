import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Signup Data:", formData);
  };

  return (
    <div className="signup-page">

      {/* Left Section */}
      <div className="signup-left">

        <div className="signup-brand">
          <img src="/WEB-LOGO-removebg.png" alt="Track Your Application" />
        </div>

        <div className="signup-content">
          <h1>
            Start tracking your
            <span> applications.</span>
          </h1>

          <p>
            Create your account and keep all your job
            applications organized in one place.
          </p>

          <div className="signup-points">
            <div>
              <span>✓</span>
              Track all your applications
            </div>

            <div>
              <span>✓</span>
              Manage interviews and deadlines
            </div>

            <div>
              <span>✓</span>
              Monitor your application progress
            </div>
          </div>
        </div>

      </div>


      {/* Right Section */}
      <div className="signup-right">

        <div className="signup-card">

          <div className="form-heading">
            <h2>Create Account</h2>

            <p>
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>
          </div>


          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>


            <div className="form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>


            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>


            <div className="form-group">
              <label>Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>


            <div className="terms">
              <input type="checkbox" required />

              <p>
                I agree to the Terms & Conditions and Privacy Policy.
              </p>
            </div>


            <button type="submit" className="create-account">
              Create Account
            </button>

          </form>


          <div className="or">
            <span>OR</span>
          </div>


          <button className="google-btn">
            <span><img src="/google_logo.png" alt="" /></span>
            Continue with Google
          </button>

        </div>

      </div>

    </div>
  );
}

export default Signup;