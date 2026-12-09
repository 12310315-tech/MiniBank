import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff
} from "lucide-react";

import "../styles/Login.css";

function Login({ login }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const message = await login(
        email,
        password,
        remember
      );

      if (message) {
        setError(message);
        return;
      }

      navigate("/dashboard", { replace: true });

    } catch {

      setError("Unable to login. Please try again.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">

          <div className="login-logo">
            <Landmark size={36} />
            <h2>MiniBank</h2>
          </div>

          <p>Your money. Your control.</p>

        </div>

      </div>

      <div className="login-right">

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          <h1>Login</h1>

          <p className="login-subtitle">
            Welcome back! Please login to your account.
          </p>

          <div className="login-input-group">

            <Mail size={19} />

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="login-input-group">

            <LockKeyhole size={19} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="login-eye"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
            >

              {showPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />}

            </button>

          </div>

          <div className="login-options">

            <label>

              <input
                type="checkbox"
                checked={remember}
                onChange={(e) =>
                  setRemember(e.target.checked)
                }
              />

              Remember me

            </label>

            <button
              type="button"
              className="login-link"
              onClick={() =>
                alert("Password reset requires a backend.")
              }
            >
              Forgot password?
            </button>

          </div>

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >

            {loading ? "Logging in..." : "Login"}

          </button>

          <p className="login-footer">

            Don't have an account?

            <Link
              to="/register"
              className="login-link"
            >
              Register
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;