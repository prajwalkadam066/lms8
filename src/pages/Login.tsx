import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Shield, CheckCircle, AlertCircle } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Using the Express.js backend API
  const API_URL = "/api/auth/login";

  useEffect(() => {
    const storedSession = localStorage.getItem("auth_session");
    if (storedSession) {
      const from = (location.state as any)?.from || "/";
      navigate(from);
    }
  }, []);

  const validateInput = () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return false;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateInput()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Login failed");
      }

      // Save session in localStorage
      localStorage.setItem("auth_session", JSON.stringify({
        token: data.token,
        user: data.user,
      }));

      setSuccess("Login successful! Redirecting...");

      // Optional: trigger global event
      window.dispatchEvent(new Event("authchange"));

      // Redirect after short delay
      setTimeout(() => {
        const from = (location.state as any)?.from || "/";
        navigate(from);
      }, 1000);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = (e: React.MouseEvent) => {
    e.preventDefault();
    setError("Sign-up is disabled in this demo. Use admin@example.com / admin123.");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-purple-700 p-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-6">
            Welcome to LicenseHub Enterprise
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Streamline your software license management with enterprise-grade
            security and control.
          </p>
          <div className="space-y-6">
            <Feature
              title="Centralized Management"
              description="Manage all your software licenses from a single dashboard"
            />
            <Feature
              title="Cost Optimization"
              description="Track and optimize your software spending across teams"
            />
            <Feature
              title="Compliance & Security"
              description="Stay compliant with automated license tracking and renewals"
            />
          </div>
        </div>
        <BlurDecor />
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Shield className="h-12 w-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Sign in to your account
            </h2>
            <p className="text-gray-600">
              Access your enterprise license management dashboard
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <Alert message={error} type="error" />
          )}
          {success && (
            <Alert message={success} type="success" />
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              hint="Must be at least 6 characters"
            />

            <div className="space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Sign In"}
              </button>

              <button
                onClick={handleSignUp}
                disabled={loading}
                className="w-full px-4 py-3 text-blue-600 bg-white border-2 border-blue-600 rounded-lg hover:bg-blue-50 disabled:opacity-50"
              >
                Create Enterprise Account
              </button>
            </div>
          </form>

          <div className="text-center text-sm text-gray-600">
            By signing in, you agree to our{" "}
            <a href="#" className="text-blue-600 hover:underline">Terms</a> and{" "}
            <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
}

// 🧩 Utility components
const Feature = ({ title, description }: { title: string, description: string }) => (
  <div className="flex items-start space-x-4">
    <CheckCircle className="h-6 w-6 text-white mt-1" />
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-white/80">{description}</p>
    </div>
  </div>
);

const BlurDecor = () => (
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
  </div>
);

const Alert = ({ message, type }: { message: string, type: "error" | "success" }) => (
  <div className={`flex items-center space-x-2 p-4 rounded-lg ${
    type === "error" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"
  }`}>
    {type === "error" ? <AlertCircle className="h-5 w-5" /> : <CheckCircle className="h-5 w-5" />}
    <p>{message}</p>
  </div>
);

const Input = ({
  label,
  id,
  type,
  value,
  onChange,
  required,
  minLength,
  hint
}: {
  label: string;
  id: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  minLength?: number;
  hint?: string;
}) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      minLength={minLength}
      className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      autoComplete={type === "password" ? "current-password" : "email"}
    />
    {hint && <p className="mt-2 text-sm text-gray-500">{hint}</p>}
  </div>
);

export default Login;
