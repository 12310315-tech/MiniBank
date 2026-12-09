import { useState } from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";
import {
  Landmark,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff
} from "lucide-react";

import "../styles/Register.css";

function Register({ register }) {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

 const handleRegister = async (e) => {

  e.preventDefault();

  setError("");

  if (password !== confirmPassword) {
    setError("Passwords do not match!");
    return;
  }

  setLoading(true);

  try {

    const message = await register(
      fullName,
      email,
      password
    );

    if (message) {
      setError(message);
      return;
    }

    alert("Account created successfully!");

    navigate("/login");

  } catch {

    setError("Unable to create account.");

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="register-page">

      {/* Left Side */}

      <div className="register-left">

        <div className="register-brand">

          <div className="register-logo">
            <Landmark size={36} />
            <h2>MiniBank</h2>
          </div>

          <p>Your money. Your control.</p>

        </div>

      </div>

      {/* Right Side */}

      <div className="register-right">

        <form
          className="register-form"
          onSubmit={handleRegister}
        >

          <h1>Create Account</h1>

          <p className="register-subtitle">
            Join MiniBank today and start managing your finances.
          </p>

          {/* Full Name */}

          <div className="register-input-group">

            <User size={19} />

            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

          </div>

          {/* Email */}

          <div className="register-input-group">

            <Mail size={19} />

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          {/* Password */}

          <div className="register-input-group">

            <LockKeyhole size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />

            <button
              type="button"
              className="register-eye"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* Confirm Password */}

          <div className="register-input-group">

            <LockKeyhole size={19} />

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="register-eye"
              aria-label="Toggle confirm password visibility"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {/* Error Message */}

          {error && (
            <p className="register-error">
              {error}
            </p>
          )}

          {/* Register Button */}

         <button
  type="submit"
  className="register-button"
  disabled={loading}
>

  {loading ? "Creating account..." : "Register"}

</button>

          {/* Login Link */}

          <p className="register-footer">
            Already have an account?
            <Link to="/login">Login</Link>
          </p>

        </form>

      </div>

    </div>
  );
}

export default Register;