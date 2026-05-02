import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Search, Download, Trash2, Users, RefreshCw, Shield, Eye, EyeOff, Send, Radio, ChevronDown } from "lucide-react";

const TOKEN_KEY = "cc_admin_token";

interface Subscriber {
  id: number;
  email: string;
  name: string | null;
  source: string;
  subscribedAt: string;
  active: boolean;
}

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        onLogin(data.token);
      } else {
        setError(data.error ?? "Login failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050510] flex items-center justify-center px-4">
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(ellipse_at_center,#a855f7,transparent_60%)]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 mb-5">
            <Shield className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Admin Access</h1>
          <p className="text-sm text-white/40 font-mono uppercase tracking-widest">Cosmic Chronicles</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8"
        >
          <div className="flex flex-col gap-1.5 mb-5">
            <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none px-4 py-3 pr-11 text-sm text-white placeholder:text-white/20 transition-colors"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-rose-400 mb-4 font-mono">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="group w-full relative inline-flex items-center justify-center gap-2 rounded-xl overflow-hidden py-3.5 font-semibold text-white transition-all disabled:opacity-50"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary" />
            <span className="absolute inset-0 bg-gradient-to-r from-secondary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <span className="relative flex items-center gap-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Verifying…</>
              ) : (
                <><Shield className="w-4 h-4" /> Enter Mission Control</>
              )}
            </span>
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Admin Dashboard ───────────────────────────────────────────────────────────
function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [qotdStatus, setQotdStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [broadcastSubject, setBroadcastSubject] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastConfirm, setBroadcastConfirm] = useState(false);
  const [broadcastStatus, setBroadcastStatus] = useState<"idle" | "sending" | "queued" | "error">("idle");
  const [broadcastResult, setBroadcastResult] = useState<{ recipientCount: number } | null>(null);

  const fetchSubscribers = useCallback(async (q = "") => {
    setLoading(true);
    setError("");
    try {
      const url = q ? `/api/admin/subscribers/search?q=${encodeURIComponent(q)}` : "/api/admin/subscribers";
      const res = await fetch(url, { headers: authHeaders(token) });
      if (res.status === 401) { onLogout(); return; }
      const data = await res.json();
      setSubscribers(data.subscribers ?? []);
      setTotal(data.total ?? 0);
    } catch {
      setError("Failed to load subscribers.");
    } finally {
      setLoading(false);
    }
  }, [token, onLogout]);

  useEffect(() => { fetchSubscribers(); }, [fetchSubscribers]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => fetchSubscribers(query), 300);
    return () => clearTimeout(t);
  }, [query, fetchSubscribers]);

  const handleDelete = async (id: number) => {
    if (!confirm("Remove this subscriber?")) return;
    setDeleting(id);
    try {
      await fetch(`/api/admin/subscribers/${id}`, { method: "DELETE", headers: authHeaders(token) });
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      setTotal((t) => t - 1);
    } finally {
      setDeleting(null);
    }
  };

  const sendQotd = async () => {
    setQotdStatus("sending");
    try {
      const res = await fetch("/api/admin/send-qotd", { method: "POST", headers: authHeaders(token) });
      if (res.ok) {
        setQotdStatus("sent");
        setTimeout(() => setQotdStatus("idle"), 4000);
      } else {
        setQotdStatus("error");
        setTimeout(() => setQotdStatus("idle"), 4000);
      }
    } catch {
      setQotdStatus("error");
      setTimeout(() => setQotdStatus("idle"), 4000);
    }
  };

  const handleBroadcast = async () => {
    if (!broadcastSubject.trim() || !broadcastMessage.trim()) return;
    setBroadcastStatus("sending");
    setBroadcastConfirm(false);
    try {
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify({ subject: broadcastSubject.trim(), message: broadcastMessage.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setBroadcastStatus("queued");
        setBroadcastResult({ recipientCount: data.recipientCount ?? 0 });
        setTimeout(() => {
          setBroadcastStatus("idle");
          setBroadcastSubject("");
          setBroadcastMessage("");
          setBroadcastResult(null);
          setBroadcastOpen(false);
        }, 5000);
      } else {
        setBroadcastStatus("error");
        setTimeout(() => setBroadcastStatus("idle"), 5000);
      }
    } catch {
      setBroadcastStatus("error");
      setTimeout(() => setBroadcastStatus("idle"), 5000);
    }
  };

  const exportCSV = () => {
    const header = "ID,Email,Name,Source,Subscribed At\n";
    const rows = subscribers.map((s) =>
      [s.id, `"${s.email}"`, `"${s.name ?? ""}"`, s.source, new Date(s.subscribedAt).toISOString()].join(",")
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cosmic-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050510] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#050510]/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-primary" />
            </div>
            <div>
              <span className="font-bold text-sm">Mission Control</span>
              <span className="hidden sm:inline text-white/30 font-mono text-xs ml-2">Cosmic Chronicles</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchSubscribers(query)}
              className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-white/40 hover:text-white hover:bg-white/5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-10">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: <Users className="w-5 h-5 text-primary" />, label: "Total Subscribers", value: total },
            { icon: <Users className="w-5 h-5 text-green-400" />, label: "Showing Now", value: subscribers.length },
            { icon: <Shield className="w-5 h-5 text-cyan-400" />, label: "Source", value: "Website" },
          ].map(({ icon, label, value }) => (
            <div key={label} className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 mb-2">{icon}<span className="text-xs text-white/40 font-mono uppercase tracking-wider">{label}</span></div>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email…"
              className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/25 transition-colors"
            />
          </div>
          <button
            onClick={exportCSV}
            disabled={subscribers.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-sm font-mono text-white/70 hover:text-white transition-all disabled:opacity-40"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={sendQotd}
            disabled={qotdStatus === "sending"}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-mono transition-all ${
              qotdStatus === "sent"
                ? "bg-green-500/10 border-green-500/40 text-green-400"
                : qotdStatus === "error"
                  ? "bg-rose-500/10 border-rose-500/40 text-rose-400"
                  : "bg-primary/10 border-primary/30 hover:bg-primary/20 text-primary"
            } disabled:opacity-60`}
            title="Send today's Quote of the Day email with Story card PNG attached"
          >
            {qotdStatus === "sending" ? (
              <><span className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />Sending…</>
            ) : qotdStatus === "sent" ? (
              <><span className="text-base leading-none">✓</span>Sent!</>
            ) : qotdStatus === "error" ? (
              <>✗ Failed</>
            ) : (
              <><Send className="w-4 h-4" />Send QOTD</>
            )}
          </button>
        </div>

        {/* Table */}
        {error && <p className="text-rose-400 text-sm font-mono mb-4">{error}</p>}

        <div className="rounded-2xl border border-white/8 overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1fr_auto_auto] gap-4 px-5 py-3 bg-white/[0.02] border-b border-white/8">
            {["Email", "Name", "Joined", ""].map((h) => (
              <span key={h} className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">{h}</span>
            ))}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20 text-white/30">
              <span className="w-5 h-5 border-2 border-white/10 border-t-primary rounded-full animate-spin" />
            </div>
          ) : subscribers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-white/30">
              <Users className="w-10 h-10 opacity-30" />
              <p className="text-sm font-mono">{query ? "No results found" : "No subscribers yet"}</p>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {subscribers.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2, delay: i * 0.02 }}
                  className="grid grid-cols-[1fr_1fr_auto_auto] gap-4 items-center px-5 py-4 border-b border-white/5 hover:bg-white/[0.015] last:border-0 transition-colors"
                >
                  <span className="text-sm text-white truncate">{s.email}</span>
                  <span className="text-sm text-white/50 truncate">{s.name ?? <span className="italic opacity-40">—</span>}</span>
                  <span className="font-mono text-[11px] text-white/30 whitespace-nowrap">
                    {new Date(s.subscribedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <button
                    onClick={() => handleDelete(s.id)}
                    disabled={deleting === s.id}
                    className="p-1.5 rounded-lg text-white/20 hover:text-rose-400 hover:bg-rose-500/10 transition-colors disabled:opacity-40"
                    title="Remove subscriber"
                  >
                    {deleting === s.id
                      ? <span className="w-3.5 h-3.5 border border-rose-400/30 border-t-rose-400 rounded-full animate-spin block" />
                      : <Trash2 className="w-3.5 h-3.5" />}
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        <p className="mt-4 text-center font-mono text-[10px] text-white/20 uppercase tracking-widest">
          {subscribers.length} of {total} subscribers shown
        </p>

        {/* Broadcast Panel */}
        <div className="mt-10 rounded-2xl border border-white/8 overflow-hidden">
          <button
            onClick={() => setBroadcastOpen((v) => !v)}
            className="w-full flex items-center justify-between px-6 py-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Radio className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Broadcast to Subscribers</p>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider mt-0.5">
                  Send a message to all {total} subscribers
                </p>
              </div>
            </div>
            <ChevronDown className={`w-4 h-4 text-white/30 transition-transform duration-300 ${broadcastOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {broadcastOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 py-6 border-t border-white/8 flex flex-col gap-5">
                  {/* Note */}
                  <div className="flex gap-3 rounded-xl bg-amber-500/5 border border-amber-500/20 px-4 py-3">
                    <span className="text-amber-400 shrink-0 mt-0.5">⚠</span>
                    <p className="text-xs text-amber-300/70 leading-relaxed">
                      To send to all subscribers, verify your domain at{" "}
                      <a href="https://resend.com/domains" target="_blank" rel="noopener noreferrer" className="underline text-amber-300">resend.com/domains</a>
                      {" "}first. Until then, broadcasts will only reach{" "}
                      <span className="text-amber-300">cosmicchronicles483@gmail.com</span> as a preview.
                    </p>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={broadcastSubject}
                      onChange={(e) => setBroadcastSubject(e.target.value)}
                      maxLength={120}
                      placeholder="e.g. The Black Hole at the Centre of Our Galaxy"
                      className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/20 transition-colors"
                      disabled={broadcastStatus === "sending" || broadcastStatus === "queued"}
                    />
                    <p className="text-right font-mono text-[10px] text-white/20">{broadcastSubject.length}/120</p>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
                      Message
                    </label>
                    <textarea
                      value={broadcastMessage}
                      onChange={(e) => setBroadcastMessage(e.target.value)}
                      maxLength={6000}
                      rows={7}
                      placeholder={"Write your message here.\n\nBlank lines create new paragraphs in the email.\n\nYou can write naturally — it will be formatted automatically."}
                      className="w-full rounded-xl bg-white/5 border border-white/10 focus:border-primary/50 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-white/20 transition-colors resize-none leading-relaxed"
                      disabled={broadcastStatus === "sending" || broadcastStatus === "queued"}
                    />
                    <p className="text-right font-mono text-[10px] text-white/20">{broadcastMessage.length}/6000</p>
                  </div>

                  {/* Actions */}
                  {!broadcastConfirm ? (
                    <button
                      onClick={() => setBroadcastConfirm(true)}
                      disabled={!broadcastSubject.trim() || !broadcastMessage.trim() || total === 0 || broadcastStatus === "sending" || broadcastStatus === "queued"}
                      className="group relative inline-flex items-center justify-center gap-2 rounded-xl overflow-hidden py-3.5 font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-secondary" />
                      <span className="absolute inset-0 bg-gradient-to-r from-secondary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700 group-disabled:opacity-0" />
                      <Radio className="relative w-4 h-4" />
                      <span className="relative">Send to {total} subscriber{total !== 1 ? "s" : ""}</span>
                    </button>
                  ) : (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 flex flex-col gap-3">
                      <p className="text-sm text-white font-semibold">Confirm broadcast?</p>
                      <p className="text-xs text-white/50">
                        This will send <span className="text-white">&ldquo;{broadcastSubject}&rdquo;</span> to{" "}
                        <span className="text-white font-semibold">{total} subscriber{total !== 1 ? "s" : ""}</span>. This cannot be undone.
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={handleBroadcast}
                          className="flex-1 py-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-sm font-semibold hover:bg-rose-500/30 transition-colors"
                        >
                          {broadcastStatus === "sending" ? (
                            <span className="flex items-center justify-center gap-2">
                              <span className="w-4 h-4 border-2 border-rose-400/20 border-t-rose-400 rounded-full animate-spin" />
                              Sending…
                            </span>
                          ) : "Yes, send it"}
                        </button>
                        <button
                          onClick={() => setBroadcastConfirm(false)}
                          className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/50 text-sm font-semibold hover:bg-white/10 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Result */}
                  <AnimatePresence>
                    {broadcastStatus === "queued" && broadcastResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-xl border border-green-500/30 bg-green-500/5 px-4 py-3 flex items-center gap-3"
                      >
                        <span className="text-green-400 text-lg">✓</span>
                        <p className="text-sm text-green-300">
                          Broadcast queued for <span className="font-semibold">{broadcastResult.recipientCount}</span> recipient{broadcastResult.recipientCount !== 1 ? "s" : ""}. Emails are sending in the background.
                        </p>
                      </motion.div>
                    )}
                    {broadcastStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-xl border border-rose-500/30 bg-rose-500/5 px-4 py-3"
                      >
                        <p className="text-sm text-rose-300">Something went wrong. Check the server logs and try again.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// ─── Admin Root ────────────────────────────────────────────────────────────────
export default function Admin() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));

  const handleLogin = (t: string) => setToken(t);

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  if (!token) return <LoginScreen onLogin={handleLogin} />;
  return <Dashboard token={token} onLogout={handleLogout} />;
}
