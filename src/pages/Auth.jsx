import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { ArrowRightIcon, CheckIcon, LockIcon } from "../Components/icons";

export default function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const { user, signUp, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    setFormError("");
    reset();
  }, [mode, reset]);

  function switchMode(next) {
    setSearchParams({ mode: next });
  }

  function onSubmit(data) {
    setFormError("");
    try {
      if (mode === "signup") {
        signUp(data.email.trim(), data.password);
      } else {
        login(data.email.trim(), data.password);
      }
      navigate("/");
    } catch (error) {
      setFormError(error.message);
    }
  }

  if (user) {
    return (
      <main className="page container">
        <div className="auth-shell auth-shell-single">
          <div className="auth-card auth-card-centered">
            <span className="auth-avatar-large">{user.email.charAt(0).toUpperCase()}</span>
            <h1>You are signed in</h1>
            <p className="auth-subtitle">
              Signed in as <strong>{user.email}</strong> (demo account stored in this browser).
            </p>
            <Link to="/#shop" className="btn btn-primary btn-large">
              Continue shopping <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page container">
      <div className="auth-shell">
        <aside className="auth-aside">
          <img src="/products/mechanical-keyboard.jpg" alt="" />
          <div className="auth-aside-overlay">
            <p className="eyebrow eyebrow-light">ShopHub account</p>
            <h2>Your desk setup, saved between visits.</h2>
            <ul>
              <li><CheckIcon size={15} /> Cart persists in your browser</li>
              <li><CheckIcon size={15} /> Validated sign-up &amp; login forms</li>
              <li><CheckIcon size={15} /> No backend — demo only</li>
            </ul>
          </div>
        </aside>

        <div className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={mode === "login" ? "is-active" : ""}
              onClick={() => switchMode("login")}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              className={mode === "signup" ? "is-active" : ""}
              onClick={() => switchMode("signup")}
            >
              Sign up
            </button>
          </div>

          <h1>{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
          <p className="auth-subtitle">
            {mode === "signup"
              ? "Create a demo account to try the full storefront flow."
              : "Log in with the demo account you created on this browser."}
          </p>

          {formError && (
            <p className="form-banner form-banner-error" role="alert">
              {formError}
            </p>
          )}

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input
                className={`form-input${errors.email ? " has-error" : ""}`}
                type="email"
                id="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && <span className="form-error">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                className={`form-input${errors.password ? " has-error" : ""}`}
                type="password"
                id="password"
                placeholder="At least 6 characters"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                })}
              />
              {errors.password && <span className="form-error">{errors.password.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-large btn-block" disabled={isSubmitting}>
              {mode === "signup" ? "Create account" : "Log in"} <ArrowRightIcon size={18} />
            </button>
          </form>

          <p className="auth-switch">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button type="button" className="auth-link" onClick={() => switchMode("login")}>
                  Log in
                </button>
              </>
            ) : (
              <>
                Don’t have an account?{" "}
                <button type="button" className="auth-link" onClick={() => switchMode("signup")}>
                  Sign up
                </button>
              </>
            )}
          </p>

          <p className="auth-note">
            <LockIcon size={15} /> Demo auth only — accounts are stored in localStorage,
            never sent to a server. Don’t reuse a real password.
          </p>
        </div>
      </div>
    </main>
  );
}
