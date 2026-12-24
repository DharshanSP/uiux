import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, X } from "lucide-react";

type LoginPageProps = {
  portalLabel?: string;
};

export function LoginPage({ portalLabel }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const onResetSubmit = (event: FormEvent) => {
    event.preventDefault();
    setResetSent(true);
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

          <form className="auth-form" onSubmit={onSubmit}>
            <label className="min-field">
              <span className="min-mono-label">EMAIL ADDRESS</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="min-field">
              <span className="min-mono-label">PASSWORD</span>
              <div className="min-input-wrap">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            </label>

            <div className="auth-row">
              <button
                type="button"
                className="text-link-btn"
                onClick={() => {
                  setResetOpen(true);
                  setResetSent(false);
                }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-dark btn-full btn-lg">
              Login
              <ArrowRight size={16} />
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
              <form className="auth-form" onSubmit={onResetSubmit}>
                <label className="min-field">
                  <span className="min-mono-label">EMAIL ADDRESS</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn btn-dark btn-full">
                  Send OTP
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
