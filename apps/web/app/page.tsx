
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  BriefcaseBusiness,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Target,
  CheckCircle2,
} from "lucide-react";

const API = "http://localhost:3001";

export default function HomePage() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (isRegister && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister
        ? `${API}/auth/register`
        : `${API}/auth/login`;

      const payload = isRegister
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            (isRegister
              ? "Registration failed."
              : "Invalid email or password.")
        );
      }

      if (!data.token) {
        throw new Error("Authentication token was not returned by the server.");
      }

      localStorage.setItem("job_tracker_token", data.token);
      localStorage.setItem(
        "job_tracker_user",
        JSON.stringify(data.user)
      );

      window.location.href = "/dashboard";
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#090b0d] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-yellow-400/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-yellow-400/10 blur-[120px]" />

      {/* Left content */}
      <section className="relative hidden w-1/2 flex-col justify-between border-r border-white/10 p-12 lg:flex xl:p-16">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-black shadow-lg shadow-yellow-400/20">
            <BriefcaseBusiness size={25} />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">
              Career<span className="text-yellow-400">Track</span>
            </h1>
            <p className="text-[10px] tracking-[0.25em] text-gray-500">
              YOUR CAREER COMMAND CENTER
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 text-xs font-semibold text-yellow-300">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            YOUR NEXT OPPORTUNITY STARTS HERE
          </div>

          <h2 className="text-5xl font-black leading-[1.15] tracking-tight xl:text-6xl">
            Take control
            <br />
            of your
            <br />
            <span className="text-yellow-400">career journey.</span>
          </h2>

          <p className="mt-7 max-w-md text-base leading-8 text-gray-400">
            Track applications, organize opportunities, manage interviews
            and move closer to your dream job with one powerful workspace.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            <Feature
              icon={<Target size={20} />}
              title="Stay focused"
              description="Organize every opportunity"
            />
            <Feature
              icon={<TrendingUp size={20} />}
              title="Track progress"
              description="Monitor your job pipeline"
            />
            <Feature
              icon={<ShieldCheck size={20} />}
              title="Secure access"
              description="Your account is protected"
            />
            <Feature
              icon={<CheckCircle2 size={20} />}
              title="Stay organized"
              description="Manage your applications"
            />
          </div>
        </div>

        <p className="text-xs text-gray-600">
          © 2026 CareerTrack. Build your future.
        </p>
      </section>

      {/* Right authentication panel */}
      <section className="relative flex min-h-screen w-full items-center justify-center px-5 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400 text-black">
              <BriefcaseBusiness size={23} />
            </div>
            <h1 className="text-xl font-black">
              Career<span className="text-yellow-400">Track</span>
            </h1>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
              {isRegister ? "Create your account" : "Welcome back"}
            </p>

            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              {isRegister ? "Start your journey." : "Good to see you."}
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              {isRegister
                ? "Create your account and start organizing your career."
                : "Sign in to access your personal job application workspace."}
            </p>
          </div>

          <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/10 bg-[#111518] p-1">
            <button
              type="button"
              onClick={() => {
                setIsRegister(false);
                setError("");
              }}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                !isRegister
                  ? "bg-yellow-400 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => {
                setIsRegister(true);
                setError("");
              }}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                isRegister
                  ? "bg-yellow-400 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-300">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="form-input"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter at least 8 characters"
                  className="form-input pr-12"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-yellow-400 py-4 text-sm font-black text-black shadow-lg shadow-yellow-400/10 transition hover:-translate-y-0.5 hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isRegister
                ? "Create account"
                : "Sign in to dashboard"}

              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-gray-600">
              CAREERTRACK WORKSPACE
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <p className="text-center text-sm text-gray-500">
            {isRegister
              ? "Already have an account?"
              : "New to CareerTrack?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
              className="font-bold text-yellow-400 hover:text-yellow-300"
            >
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </p>

          <p className="mt-10 text-center text-xs text-gray-600">
            By continuing, you agree to use CareerTrack responsibly.
          </p>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-yellow-400/30">
      <div className="mb-3 text-yellow-400">{icon}</div>
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
    </div>
  );
}
