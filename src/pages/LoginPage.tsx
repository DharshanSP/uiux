import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, X } from "lucide-react";

type LoginPageProps = {
  portalLabel?: string;
};

type LoginErrors = {
  email?: string;
  password?: string;
  resetEmail?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage({ portalLabel }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const loginTimer = useRef<number | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (loginTimer.current !== null) window.clearTimeout(loginTimer.current);
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!resetOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resetOpen]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (loading) return;

    const next: LoginErrors = {};
    if (!email.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!password) {
      next.password = "Password is required.";
    } else if (password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }

    setErrors(next);
    setSubmitted(false);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    loginTimer.current = window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const onResetSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (resetLoading) return;

    if (!EMAIL_RE.test(resetEmail.trim())) {
      setErrors((prev) => ({ ...prev, resetEmail: "Enter a valid email address." }));
      return;
    }

    setErrors((prev) => ({ ...prev, resetEmail: undefined }));
    setResetLoading(true);
    resetTimer.current = window.setTimeout(() => {
      setResetLoading(false);
      setResetSent(true);
    }, 600);
  };

  const openReset = () => {
    setResetOpen(true);
    setResetSent(false);
    setResetLoading(false);
    setErrors((prev) => ({ ...prev, resetEmail: undefined }));
  };

  return (
    <section className="min-auth">
      <div className="site-container min-auth-grid">
        <div className="min-auth-left">
          <a className="auth-brand" href="/">
            <span className="nav-logo">
              <img src="/images/Logo.png" alt="" width={40} height={40} />
            </span>
            <span>Internsland</span>
          </a>

          <div className="min-auth-copy">
            <span className="min-mono-label">
              {portalLabel ? `${portalLabel.toUpperCase()} · ACCESS` : "PORTAL ACCESS · IN"}
            </span>
            <h1>
              <em>Learn.</em> Explore.
              <br />
              Get Internships.
            </h1>
            <p>
              A single minimal workspace connecting verified students, colleges,
              and hiring teams across India.
            </p>
          </div>

          <span className="min-mono-label">TRUSTED BY 1000+ COMPANIES &amp; COLLEGES</span>
        </div>

        <div className="min-auth-panel">
          <a className="auth-back" href="/">
            <ArrowLeft size={15} />
            Back to home
          </a>

          <h2>Welcome back</h2>
          <p className="auth-sub">Login to continue your journey.</p>

          {submitted && (
            <div className="auth-notice" role="status">
              <CheckCircle2 size={16} />
              <span>
                UI preview mode — authentication connects to{" "}
                <strong>internsland.co.in</strong>.
              </span>
            </div>
          )}

          <form className="auth-form" onSubmit={onSubmit} noValidate>
            <label className="min-field">
              <span className="min-mono-label">EMAIL ADDRESS</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
              />
              {errors.email && (
                <span id="login-email-error" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </label>

            <label className="min-field">
              <span className="min-mono-label">PASSWORD</span>
              <div className="min-input-wrap">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                />
                <button
                  type="button"
                  className="input-eye"
                  aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass((v) => !v)}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <span id="login-password-error" className="field-error" role="alert">
                  {errors.password}
                </span>
              )}
            </label>

            <div className="auth-row">
              <button
                type="button"
                className="text-link-btn"
                onClick={openReset}
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="btn btn-dark btn-full btn-lg"
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                <>
                  Login
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="auth-switch">
            Don&rsquo;t have an account? <a href="/signin">Sign up</a>
          </p>
        </div>
      </div>

      {resetOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
          onClick={() => setResetOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="reset-title">Reset your password</h3>
              <button
                type="button"
                className="icon-close"
                aria-label="Close"
                onClick={() => setResetOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <p className="auth-sub">
              Enter your registered email address to receive a 6-digit OTP.
            </p>
            {resetSent ? (
              <div className="auth-notice" role="status">
                <CheckCircle2 size={16} />
                <span>OTP preview ready for {resetEmail || "your email"}.</span>
              </div>
            ) : (
              <form className="auth-form" onSubmit={onResetSubmit} noValidate>
                <label className="min-field">
                  <span className="min-mono-label">EMAIL ADDRESS</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={resetEmail}
                    aria-invalid={Boolean(errors.resetEmail)}
                    aria-describedby={errors.resetEmail ? "reset-email-error" : undefined}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (errors.resetEmail) {
                        setErrors((prev) => ({ ...prev, resetEmail: undefined }));
                      }
                    }}
                  />
                  {errors.resetEmail && (
                    <span id="reset-email-error" className="field-error" role="alert">
                      {errors.resetEmail}
                    </span>
                  )}
                </label>
                <button
                  type="submit"
                  className="btn btn-dark btn-full"
                  disabled={resetLoading}
                  aria-busy={resetLoading}
                >
                  {resetLoading ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Sending OTP...
                    </>
                  ) : (
                    "Send OTP"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
