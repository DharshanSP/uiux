import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";

type RoleKey = "student" | "college" | "company";

const roles: Array<{
  key: RoleKey;
  index: string;
  title: string;
  desc: string;
  planNote: string;
}> = [
  {
    key: "student",
    index: "01",
    title: "Student",
    desc: "Find internships, jobs and freelance work. Free if your college is on Internsland.",
    planNote: "Free with college invite code · ₹99 / 2 years individual",
  },
  {
    key: "college",
    index: "02",
    title: "College",
    desc: "Onboard students in bulk, manage placements and connect with companies.",
    planNote: "₹9,999 / year institutional plan",
  },
  {
    key: "company",
    index: "03",
    title: "Company",
    desc: "Post requirements, find verified candidates and manage your hiring pipeline.",
    planNote: "₹999 / year unlimited hiring plan",
  },
];

const steps = ["Account Type", "User Profile", "Subscription"];

type SignupPageProps = {
  initialRole?: RoleKey;
};

type SignupErrors = {
  fullName?: string;
  email?: string;
  org?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupPage({ initialRole = "student" }: SignupPageProps) {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<RoleKey>(initialRole);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | null>(null);

  const selected = roles.find((item) => item.key === role) ?? roles[0];

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const handleProfileNext = (event: FormEvent) => {
    event.preventDefault();
    if (loading) return;

    const next: SignupErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Enter your full name.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (org.trim().length < 2) {
      next.org =
        role === "student"
          ? "Enter your college name."
          : role === "college"
            ? "Enter your institution name."
            : "Enter your company name.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 600);
  };

  const handleComplete = () => {
    if (loading || done) return;
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 700);
  };

  return (
    <section className="min-auth">
      <div className="site-container min-signup-wrap">
        <div className="signup-head">
          <a className="auth-brand" href="/">
            <span className="nav-logo">
              <img src="/images/Logo.png" alt="" width={40} height={40} />
            </span>
            <span>Internsland</span>
          </a>
          <a className="auth-back" href="/">
            <ArrowLeft size={15} />
            Back to home
          </a>
        </div>

        <div className="min-signup-panel">
          <span className="min-mono-label">ONBOARDING · STEP 0{step + 1} / 03</span>
          <h1 className="min-signup-title">
            Create <em>account.</em>
          </h1>

          <div className="min-stepper" aria-label="Registration steps">
            {steps.map((label, idx) => (
              <div
                key={label}
                className={`min-stepper-item${idx === step ? " is-active" : ""}${
                  idx < step ? " is-done" : ""
                }`}
              >
                <span className="min-mono-label">
                  {idx < step ? <Check size={13} strokeWidth={3} /> : `0${idx + 1}`}
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>

          {step === 0 && (
            <div className="signup-body">
              <div className="min-hairline-grid">
                {roles.map((item) => {
                  const active = role === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      className={`min-role-select${active ? " is-selected" : ""}`}
                      aria-pressed={active}
                      onClick={() => {
                        setRole(item.key);
                        setDone(false);
                        setErrors({});
                      }}
                    >
                      <span className="min-mono-label">{item.index}</span>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="signup-actions">
                <span className="auth-switch">
                  Already registered? <a href="/login">Login</a>
                </span>
                <button
                  type="button"
                  className="btn btn-dark btn-lg"
                  onClick={() => {
                    setErrors({});
                    setStep(1);
                  }}
                >
                  Next Step
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <form className="signup-body" onSubmit={handleProfileNext} noValidate>
              <div className="profile-fields">
                <label className="min-field">
                  <span className="min-mono-label">FULL NAME</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "signup-name-error" : undefined}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                  />
                  {errors.fullName && (
                    <span id="signup-name-error" className="field-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </label>
                <label className="min-field">
                  <span className="min-mono-label">EMAIL ADDRESS</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "signup-email-error" : undefined}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                  />
                  {errors.email && (
                    <span id="signup-email-error" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </label>
                <label className="min-field">
                  <span className="min-mono-label">
                    {role === "student"
                      ? "COLLEGE NAME"
                      : role === "college"
                        ? "INSTITUTION NAME"
                        : "COMPANY NAME"}
                  </span>
                  <input
                    type="text"
                    required
                    placeholder={
                      role === "student"
                        ? "e.g. Pune Institute of Technology"
                        : role === "college"
                          ? "Enter college name"
                          : "Enter company name"
                    }
                    value={org}
                    aria-invalid={Boolean(errors.org)}
                    aria-describedby={errors.org ? "signup-org-error" : undefined}
                    onChange={(e) => {
                      setOrg(e.target.value);
                      if (errors.org) {
                        setErrors((prev) => ({ ...prev, org: undefined }));
                      }
                    }}
                  />
                  {errors.org && (
                    <span id="signup-org-error" className="field-error" role="alert">
                      {errors.org}
                    </span>
                  )}
                </label>
              </div>

              <div className="signup-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setStep(0);
                    setErrors({});
                  }}
                >
                  <ArrowLeft size={15} />
                  Back
                </button>
                <button
                  type="submit"
                  className="btn btn-dark btn-lg"
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Continuing...
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className="signup-body">
              <div className="min-summary">
                <div>
                  <span className="min-mono-label">{selected.title.toUpperCase()} ACCOUNT</span>
                  <h3>{org || `New ${selected.title}`}</h3>
                  <p>{fullName || "Applicant"} · {email || "you@example.com"}</p>
                </div>
                <strong>{selected.planNote}</strong>
              </div>

              {done && (
                <div className="auth-notice" role="status">
                  <CheckCircle2 size={16} />
                  <span>
                    UI preview complete — live onboarding runs on{" "}
                    <strong>internsland.co.in/signin</strong>.
                  </span>
                </div>
              )}

              <div className="signup-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={loading}
                  onClick={() => {
                    setStep(1);
                    setDone(false);
                    setErrors({});
                  }}
                >
                  <ArrowLeft size={15} />
                  Back
                </button>
                <button
                  type="button"
                  className="btn btn-dark btn-lg"
                  disabled={loading || done}
                  aria-busy={loading}
                  onClick={handleComplete}
                >
                  {done ? (
                    <>
                      <CheckCircle2 size={16} />
                      Completed
                    </>
                  ) : loading ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Completing...
                    </>
                  ) : (
                    <>
                      Complete Setup
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
