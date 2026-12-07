
"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Plus,
  Search,
  Bell,
  LogOut,
  Download,
  RefreshCw,
  Trash2,
  Pencil,
  X,
  MapPin,
  ExternalLink,
  TrendingUp,
  Clock3,
  CheckCircle2,
  Target,
  Menu,
  Building2,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

type Stage =
  | "SAVED"
  | "APPLIED"
  | "OA"
  | "SCREEN"
  | "TECH"
  | "HM"
  | "OFFER"
  | "REJECT"
  | "WITHDRAWN"
  | "ACCEPTED";

type Application = {
  id: string;
  roleTitle: string;
  location?: string;
  source?: string;
  url?: string;
  salaryNote?: string;
  stage: Stage;
  createdAt?: string;
  updatedAt?: string;
  company?: { name: string } | null;
};

const API = "http://localhost:3001";

const stages: Stage[] = [
  "SAVED",
  "APPLIED",
  "OA",
  "SCREEN",
  "TECH",
  "HM",
  "OFFER",
  "REJECT",
  "WITHDRAWN",
  "ACCEPTED",
];

const stageLabels: Record<Stage, string> = {
  SAVED: "Saved",
  APPLIED: "Applied",
  OA: "Assessment",
  SCREEN: "Screening",
  TECH: "Technical",
  HM: "Hiring Manager",
  OFFER: "Offer",
  REJECT: "Rejected",
  WITHDRAWN: "Withdrawn",
  ACCEPTED: "Accepted",
};

const stageColors: Record<Stage, string> = {
  SAVED: "bg-gray-500/15 text-gray-300",
  APPLIED: "bg-blue-500/15 text-blue-300",
  OA: "bg-cyan-500/15 text-cyan-300",
  SCREEN: "bg-purple-500/15 text-purple-300",
  TECH: "bg-indigo-500/15 text-indigo-300",
  HM: "bg-orange-500/15 text-orange-300",
  OFFER: "bg-yellow-400/15 text-yellow-300",
  REJECT: "bg-red-500/15 text-red-300",
  WITHDRAWN: "bg-gray-500/15 text-gray-300",
  ACCEPTED: "bg-green-500/15 text-green-300",
};

const initialForm = {
  roleTitle: "",
  companyName: "",
  location: "",
  source: "",
  url: "",
  salaryNote: "",
  stage: "SAVED" as Stage,
};

export default function DashboardPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [token, setToken] = useState("");
  const [userName, setUserName] = useState("User");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const savedToken = localStorage.getItem("job_tracker_token");
    const savedUser = localStorage.getItem("job_tracker_user");

    if (!savedToken) {
      window.location.replace("/");
      return;
    }

    setToken(savedToken);

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setUserName(user.name || user.email || "User");
      } catch {
        setUserName("User");
      }
    }

    void loadApplications(savedToken);
  }, []);

  async function loadApplications(authToken = token) {
    if (!authToken) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/applications`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
        cache: "no-store",
      });

      if (response.status === 401) {
        logout();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load applications. Check your backend.");
      }

      const data = await response.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("job_tracker_token");
    localStorage.removeItem("job_tracker_user");
    window.location.href = "/";
  }

  function openAddModal() {
    setEditingId(null);
    setForm(initialForm);
    setShowModal(true);
  }

  function openEditModal(app: Application) {
    setEditingId(app.id);
    setForm({
      roleTitle: app.roleTitle || "",
      companyName: app.company?.name || "",
      location: app.location || "",
      source: app.source || "",
      url: app.url || "",
      salaryNote: app.salaryNote || "",
      stage: app.stage || "SAVED",
    });
    setShowModal(true);
  }

  async function saveApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.roleTitle.trim()) {
      setError("Job title is required.");
      return;
    }

    setSaving(true);
    setError("");

    const payload = {
      roleTitle: form.roleTitle.trim(),
      location: form.location,
      source: form.source,
      url: form.url,
      salaryNote: form.salaryNote,
      stage: form.stage,
    };

    try {
      const response = await fetch(
        editingId
          ? `${API}/applications/${editingId}`
          : `${API}/applications`,
        {
          method: editingId ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Could not save application.");
      }

      setShowModal(false);
      setEditingId(null);
      setForm(initialForm);
      await loadApplications();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save application."
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateStage(id: string, stage: Stage) {
    try {
      const response = await fetch(`${API}/applications/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ stage }),
      });

      if (!response.ok) throw new Error("Could not update stage.");

      setApplications((current) =>
        current.map((app) =>
          app.id === id ? { ...app, stage } : app
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update stage."
      );
    }
  }

  async function deleteApplication(id: string) {
    if (!window.confirm("Delete this application permanently?")) return;

    try {
      const response = await fetch(`${API}/applications/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Could not delete application.");

      setApplications((current) =>
        current.filter((app) => app.id !== id)
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete application."
      );
    }
  }

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const company = app.company?.name || "";
      const searchable =
        `${app.roleTitle} ${company} ${app.location || ""}`.toLowerCase();

      return (
        searchable.includes(search.toLowerCase()) &&
        (filter === "ALL" || app.stage === filter)
      );
    });
  }, [applications, search, filter]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviews: applications.filter((app) =>
        ["SCREEN", "TECH", "HM"].includes(app.stage)
      ).length,
      offers: applications.filter((app) =>
        ["OFFER", "ACCEPTED"].includes(app.stage)
      ).length,
      active: applications.filter((app) =>
        ["SAVED", "APPLIED", "OA", "SCREEN", "TECH", "HM"].includes(app.stage)
      ).length,
    };
  }, [applications]);

  const stageCounts = stages.map((stage) => ({
    stage,
    label: stageLabels[stage],
    count: applications.filter((app) => app.stage === stage).length,
  }));

  function exportCSV() {
    const headers = [
      "Job Title",
      "Company",
      "Location",
      "Stage",
      "Source",
      "URL",
      "Salary",
    ];

    const rows = applications.map((app) => [
      app.roleTitle,
      app.company?.name || "",
      app.location || "",
      stageLabels[app.stage],
      app.source || "",
      app.url || "",
      app.salaryNote || "",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "job-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const firstName = userName.split(" ")[0] || "User";

  return (
    <main className="min-h-screen bg-[#090b0d] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#0e1215] p-6 lg:flex">
          <Brand />

          <p className="mb-3 mt-12 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">
            Workspace
          </p>

          <nav className="space-y-2">
            <a
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl bg-yellow-400 px-4 py-3 font-bold text-black"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </a>
            <a
              href="#applications"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <BriefcaseBusiness size={19} />
              Applications
            </a>
            <a
              href="#reminders"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <Bell size={19} />
              Reminders
            </a>
          </nav>

          <div className="mt-auto border-t border-white/10 pt-5">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={19} />
              Sign out
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#090b0d]/90 px-5 py-4 backdrop-blur-xl md:px-8">
            <div className="flex items-center gap-3">
              <button
                className="rounded-lg p-2 text-gray-300 hover:bg-white/10 lg:hidden"
                onClick={() => setMobileMenu(!mobileMenu)}
              >
                <Menu size={21} />
              </button>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400">
                  Your workspace
                </p>
                <h2 className="mt-1 text-lg font-bold md:text-xl">
                  Welcome back, {firstName}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => void loadApplications()}
                title="Refresh"
                className="rounded-xl border border-white/10 p-3 text-gray-400 transition hover:border-yellow-400 hover:text-yellow-400"
              >
                <RefreshCw size={17} />
              </button>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">{userName}</p>
                <p className="text-xs text-gray-500">Job seeker</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-400/40 bg-yellow-400/10 font-bold text-yellow-300">
                {firstName.charAt(0).toUpperCase()}
              </div>
            </div>
          </header>

          {mobileMenu && (
            <div className="border-b border-white/10 bg-[#111518] p-4 lg:hidden">
              <Brand />
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href="/dashboard"
                  className="rounded-lg bg-yellow-400 p-3 font-bold text-black"
                >
                  Dashboard
                </a>
                <a href="#applications" className="rounded-lg p-3 text-gray-300">
                  Applications
                </a>
                <a href="#reminders" className="rounded-lg p-3 text-gray-300">
                  Reminders
                </a>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 rounded-lg p-3 text-left text-red-400"
                >
                  <LogOut size={17} /> Sign out
                </button>
              </div>
            </div>
          )}

          <div className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-8">
            {error && (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <span>{error}</span>
                <button onClick={() => setError("")}>
                  <X size={17} />
                </button>
              </div>
            )}

            <div className="animate-fade-up flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                  Career management
                </p>
                <h1 className="text-3xl font-black tracking-tight md:text-5xl">
                  Dashboard<span className="text-yellow-400">.</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
                  Your career journey, organized in one place. Track applications,
                  monitor progress and stay focused on your next opportunity.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={exportCSV} className="dark-button flex items-center gap-2 text-sm">
                  <Download size={17} />
                  Export CSV
                </button>
                <button onClick={openAddModal} className="yellow-button flex items-center gap-2 text-sm">
                  <Plus size={18} />
                  Add application
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total applications"
                value={stats.total}
                detail="All tracked opportunities"
                icon={<BriefcaseBusiness size={21} />}
              />
              <StatCard
                title="Interviews"
                value={stats.interviews}
                detail="Screening and interview stages"
                icon={<Clock3 size={21} />}
              />
              <StatCard
                title="Offers"
                value={stats.offers}
                detail="Offers and accepted roles"
                icon={<CheckCircle2 size={21} />}
              />
              <StatCard
                title="Active pipeline"
                value={stats.active}
                detail="Applications in progress"
                icon={<TrendingUp size={21} />}
              />
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
              <section className="dashboard-card p-5 md:p-6">
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Application pipeline</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Opportunities by application stage
                    </p>
                  </div>
                  <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-400">
                    <Target size={21} />
                  </div>
                </div>

                {loading ? (
                  <p className="py-10 text-center text-sm text-gray-500">
                    Loading pipeline...
                  </p>
                ) : applications.length === 0 ? (
                  <EmptyState
                    title="Your pipeline is empty"
                    description="Add your first application to see your progress."
                  />
                ) : (
                  <div className="space-y-4">
                    {stageCounts.map((item) => {
                      const percentage = stats.total
                        ? (item.count / stats.total) * 100
                        : 0;

                      return (
                        <div key={item.stage}>
                          <div className="mb-2 flex justify-between text-sm">
                            <span className="text-gray-300">{item.label}</span>
                            <span className="font-bold text-white">{item.count}</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-yellow-400 transition-all duration-700"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="dashboard-card p-5 md:p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Search insights</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Your job search at a glance
                    </p>
                  </div>
                  <TrendingUp className="text-yellow-400" size={22} />
                </div>

                <div className="space-y-5">
                  <Insight
                    label="Applications sent"
                    value={applications.filter((a) => a.stage !== "SAVED").length}
                    icon={<ArrowUpRight size={19} />}
                  />
                  <Insight
                    label="Interview opportunities"
                    value={stats.interviews}
                    icon={<CalendarDays size={19} />}
                  />
                  <Insight
                    label="Saved jobs"
                    value={applications.filter((a) => a.stage === "SAVED").length}
                    icon={<BriefcaseBusiness size={19} />}
                  />
                  <Insight
                    label="Companies tracked"
                    value={new Set(
                      applications
                        .map((a) => a.company?.name)
                        .filter(Boolean)
                    ).size}
                    icon={<Building2 size={19} />}
                  />
                </div>
              </section>
            </div>

            <section id="applications" className="scroll-mt-24">
              <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-yellow-400">
                    Manage your opportunities
                  </p>
                  <h3 className="text-2xl font-black">Your applications</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Search, edit and track your job applications.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative">
                    <Search
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search applications..."
                      className="form-input pl-10 sm:w-64"
                    />
                  </div>

                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="form-input sm:w-44"
                  >
                    <option value="ALL">All stages</option>
                    {stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stageLabels[stage]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="dashboard-card overflow-hidden">
                {loading ? (
                  <div className="p-12 text-center text-sm text-gray-500">
                    Loading applications...
                  </div>
                ) : filteredApplications.length === 0 ? (
                  <div className="p-12 text-center">
                    <BriefcaseBusiness
                      size={38}
                      className="mx-auto mb-4 text-gray-600"
                    />
                    <h4 className="font-bold text-gray-200">
                      {applications.length === 0
                        ? "No applications added yet"
                        : "No matching applications"}
                    </h4>
                    <p className="mt-2 text-sm text-gray-500">
                      {applications.length === 0
                        ? "Start tracking your career opportunities today."
                        : "Try a different search or filter."}
                    </p>
                    {applications.length === 0 && (
                      <button
                        onClick={openAddModal}
                        className="yellow-button mt-5"
                      >
                        <Plus size={16} className="mr-2 inline" />
                        Add first application
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="custom-scrollbar overflow-x-auto">
                    <table className="dashboard-table min-w-[850px]">
                      <thead>
                        <tr>
                          <th>Position</th>
                          <th>Location</th>
                          <th>Stage</th>
                          <th>Last updated</th>
                          <th className="text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplications.map((app) => (
                          <tr key={app.id}>
                            <td>
                              <p className="font-bold text-white">
                                {app.roleTitle}
                              </p>
                              <p className="mt-1 text-xs text-gray-500">
                                {app.company?.name || "Company not specified"}
                              </p>
                            </td>
                            <td>
                              <span className="flex items-center gap-2 text-sm text-gray-400">
                                <MapPin size={14} />
                                {app.location || "Not specified"}
                              </span>
                            </td>
                            <td>
                              <select
                                value={app.stage}
                                onChange={(e) =>
                                  void updateStage(
                                    app.id,
                                    e.target.value as Stage
                                  )
                                }
                                className={`rounded-lg px-3 py-2 text-xs font-bold outline-none ${stageColors[app.stage]}`}
                              >
                                {stages.map((stage) => (
                                  <option
                                    key={stage}
                                    value={stage}
                                    className="bg-[#111518] text-white"
                                  >
                                    {stageLabels[stage]}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="text-sm text-gray-500">
                              {app.updatedAt
                                ? new Date(app.updatedAt).toLocaleDateString()
                                : "—"}
                            </td>
                            <td>
                              <div className="flex justify-end gap-2">
                                {app.url && (
                                  <a
                                    href={app.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Open job posting"
                                    className="rounded-lg p-2 text-gray-500 hover:bg-white/10 hover:text-yellow-400"
                                  >
                                    <ExternalLink size={16} />
                                  </a>
                                )}
                                <button
                                  onClick={() => openEditModal(app)}
                                  title="Edit"
                                  className="rounded-lg p-2 text-gray-500 hover:bg-white/10 hover:text-yellow-400"
                                >
                                  <Pencil size={16} />
                                </button>
                                <button
                                  onClick={() => void deleteApplication(app.id)}
                                  title="Delete"
                                  className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-400"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            <section
              id="reminders"
              className="dashboard-card flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center md:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Bell className="text-yellow-400" size={21} />
                  <h3 className="font-bold">Reminders and follow-ups</h3>
                  <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-yellow-300">
                    Coming next
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Task scheduling and interview reminders can be connected as
                  the next feature.
                </p>
              </div>
              <CalendarDays className="hidden text-gray-600 md:block" size={30} />
            </section>

            <footer className="border-t border-white/10 py-5 text-center text-xs text-gray-600">
              CareerTrack © 2026 · Job Application Tracker Portal
            </footer>
          </div>
        </section>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#111518] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                  Job management
                </p>
                <h3 className="mt-2 text-xl font-black">
                  {editingId ? "Edit application" : "Add application"}
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveApplication} className="space-y-4">
              <FormField label="Job title *">
                <input
                  required
                  value={form.roleTitle}
                  onChange={(e) =>
                    setForm({ ...form, roleTitle: e.target.value })
                  }
                  placeholder="e.g. Full Stack Developer"
                  className="form-input"
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Company name">
                  <input
                    value={form.companyName}
                    onChange={(e) =>
                      setForm({ ...form, companyName: e.target.value })
                    }
                    placeholder="Company name"
                    className="form-input"
                  />
                </FormField>
                <FormField label="Location">
                  <input
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder="Bengaluru / Remote"
                    className="form-input"
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Application source">
                  <input
                    value={form.source}
                    onChange={(e) =>
                      setForm({ ...form, source: e.target.value })
                    }
                    placeholder="LinkedIn, company site..."
                    className="form-input"
                  />
                </FormField>
                <FormField label="Salary details">
                  <input
                    value={form.salaryNote}
                    onChange={(e) =>
                      setForm({ ...form, salaryNote: e.target.value })
                    }
                    placeholder="e.g. 8 LPA"
                    className="form-input"
                  />
                </FormField>
              </div>

              <FormField label="Job posting URL">
                <input
                  type="url"
                  value={form.url}
                  onChange={(e) =>
                    setForm({ ...form, url: e.target.value })
                  }
                  placeholder="https://..."
                  className="form-input"
                />
              </FormField>

              <FormField label="Application stage">
                <select
                  value={form.stage}
                  onChange={(e) =>
                    setForm({ ...form, stage: e.target.value as Stage })
                  }
                  className="form-input"
                >
                  {stages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stageLabels[stage]}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="dark-button"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="yellow-button"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Save changes"
                    : "Create application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-black">
        <BriefcaseBusiness size={22} />
      </div>
      <div>
        <h1 className="text-lg font-black tracking-tight">
          Career<span className="text-yellow-400">Track</span>
        </h1>
        <p className="text-[10px] tracking-widest text-gray-500">
          APPLICATION MANAGER
        </p>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  detail,
  icon,
}: {
  title: string;
  value: number;
  detail: string;
  icon: ReactNode;
}) {
  return (
    <div className="dashboard-card group p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
          {icon}
        </div>
      </div>
      <p className="mt-5 text-4xl font-black tracking-tight">{value}</p>
      <p className="mt-2 text-xs text-gray-500">{detail}</p>
    </div>
  );
}

function Insight({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="mt-1 text-2xl font-black">{value}</p>
      </div>
      <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-400">
        {icon}
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-gray-400">
        {label}
      </span>
      {children}
    </label>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="py-10 text-center">
      <BriefcaseBusiness
        size={34}
        className="mx-auto mb-3 text-gray-600"
      />
      <p className="font-semibold text-gray-300">{title}</p>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}
