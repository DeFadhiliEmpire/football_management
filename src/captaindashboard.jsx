import { useState, useEffect, useRef } from "react";

// ─── API ──────────────────────────────────────────────────────────────────────
const API = import.meta?.env?.VITE_API_URL || "http://localhost:3000";
function authH() {
  const t = localStorage.getItem("fh_token");
  return t
    ? { Authorization: `Bearer ${t}`, "Content-Type": "application/json" }
    : { "Content-Type": "application/json" };
}
async function req(path, opts = {}) {
  const res = await fetch(`${API}${path}`, { headers: authH(), ...opts });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.error || "Request failed");
  return d;
}

// ─── Palette ──────────────────────────────────────────────────────────────────
const Y = {
  50: "#fefce8",
  100: "#fef9c3",
  200: "#fef08a",
  300: "#fde047",
  400: "#facc15",
  500: "#eab308",
  600: "#ca8a04",
  700: "#a16207",
  800: "#854d0e",
};

// ─── Formations ───────────────────────────────────────────────────────────────
const FORMATIONS = {
  "4-3-3": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "LB", x: 12, y: 72 },
    { pos: "CB", x: 35, y: 72 },
    { pos: "CB", x: 65, y: 72 },
    { pos: "RB", x: 88, y: 72 },
    { pos: "LM", x: 18, y: 50 },
    { pos: "CM", x: 50, y: 47 },
    { pos: "RM", x: 82, y: 50 },
    { pos: "LW", x: 15, y: 24 },
    { pos: "ST", x: 50, y: 20 },
    { pos: "RW", x: 85, y: 24 },
  ],
  "4-4-2": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "LB", x: 12, y: 72 },
    { pos: "CB", x: 35, y: 72 },
    { pos: "CB", x: 65, y: 72 },
    { pos: "RB", x: 88, y: 72 },
    { pos: "LM", x: 10, y: 50 },
    { pos: "CM", x: 35, y: 50 },
    { pos: "CM", x: 65, y: 50 },
    { pos: "RM", x: 90, y: 50 },
    { pos: "ST", x: 34, y: 22 },
    { pos: "ST", x: 66, y: 22 },
  ],
  "3-5-2": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "CB", x: 25, y: 72 },
    { pos: "CB", x: 50, y: 72 },
    { pos: "CB", x: 75, y: 72 },
    { pos: "LM", x: 8, y: 50 },
    { pos: "CM", x: 28, y: 50 },
    { pos: "CM", x: 50, y: 47 },
    { pos: "CM", x: 72, y: 50 },
    { pos: "RM", x: 92, y: 50 },
    { pos: "ST", x: 34, y: 22 },
    { pos: "ST", x: 66, y: 22 },
  ],
  "4-2-3-1": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "LB", x: 12, y: 74 },
    { pos: "CB", x: 36, y: 74 },
    { pos: "CB", x: 64, y: 74 },
    { pos: "RB", x: 88, y: 74 },
    { pos: "DM", x: 34, y: 56 },
    { pos: "DM", x: 66, y: 56 },
    { pos: "LW", x: 14, y: 36 },
    { pos: "AM", x: 50, y: 34 },
    { pos: "RW", x: 86, y: 36 },
    { pos: "ST", x: 50, y: 16 },
  ],
  "5-3-2": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "LB", x: 8, y: 72 },
    { pos: "CB", x: 26, y: 72 },
    { pos: "CB", x: 50, y: 72 },
    { pos: "CB", x: 74, y: 72 },
    { pos: "RB", x: 92, y: 72 },
    { pos: "CM", x: 24, y: 48 },
    { pos: "CM", x: 50, y: 46 },
    { pos: "CM", x: 76, y: 48 },
    { pos: "ST", x: 34, y: 22 },
    { pos: "ST", x: 66, y: 22 },
  ],
  "3-4-3": [
    { pos: "GK", x: 50, y: 90 },
    { pos: "CB", x: 25, y: 72 },
    { pos: "CB", x: 50, y: 72 },
    { pos: "CB", x: 75, y: 72 },
    { pos: "LM", x: 10, y: 50 },
    { pos: "CM", x: 36, y: 50 },
    { pos: "CM", x: 64, y: 50 },
    { pos: "RM", x: 90, y: 50 },
    { pos: "LW", x: 14, y: 22 },
    { pos: "ST", x: 50, y: 18 },
    { pos: "RW", x: 86, y: 22 },
  ],
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const I = {
  Dash: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  Roster: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Apps: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  Fix: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Tour: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
    </svg>
  ),
  Form: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Out: () => (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  Check: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  X: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Plus: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Trash: () => (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  ),
  Arrow: () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  Ball: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  ),
  Filter: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  ),
};

// ─── Tiny helpers ─────────────────────────────────────────────────────────────
const iCls = {
  width: "100%",
  height: 40,
  border: "1.5px solid #e5e7eb",
  borderRadius: 10,
  padding: "0 12px",
  fontSize: 13,
  outline: "none",
  boxSizing: "border-box",
  background: "#fafafa",
};

function Avatar({ name = "", size = 34 }) {
  const l =
    (name || "")
      .trim()
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: Y[200],
        color: Y[800],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: size * 0.36,
        flexShrink: 0,
      }}
    >
      {l}
    </div>
  );
}

function Badge({ s }) {
  const m = {
    pending: { bg: "#fef9c3", c: Y[700], t: "Pending" },
    accepted: { bg: "#dcfce7", c: "#15803d", t: "Accepted" },
    rejected: { bg: "#fee2e2", c: "#dc2626", t: "Rejected" },
    active: { bg: "#dcfce7", c: "#15803d", t: "Active" },
    scheduled: { bg: Y[100], c: Y[700], t: "Scheduled" },
    played: { bg: "#f3f4f6", c: "#6b7280", t: "Played" },
    upcoming: { bg: Y[100], c: Y[700], t: "Upcoming" },
    ongoing: { bg: "#dbeafe", c: "#1d4ed8", t: "Ongoing" },
    home: { bg: "#dbeafe", c: "#1d4ed8", t: "Home" },
    away: { bg: "#fce7f3", c: "#be185d", t: "Away" },
    terminated: { bg: "#fee2e2", c: "#dc2626", t: "Terminated" },
  };
  const b = m[s] || m.pending;
  return (
    <span
      style={{
        background: b.bg,
        color: b.c,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 20,
        whiteSpace: "nowrap",
      }}
    >
      {b.t}
    </span>
  );
}

function StatCard({ label, value, icon, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "20px 20px 18px",
        border: "1.5px solid #f3f4f6",
        boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
        flex: 1,
        minWidth: 0,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: accent + "22",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: accent,
          marginBottom: 12,
        }}
      >
        {icon}
      </div>
      <p
        style={{
          fontSize: 30,
          fontWeight: 900,
          color: "#111",
          margin: "0 0 4px",
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      <p style={{ fontSize: 13, color: "#9ca3af", margin: 0, fontWeight: 500 }}>
        {label}
      </p>
    </div>
  );
}

function Btn({
  children,
  onClick,
  color = "yellow",
  sm,
  outline,
  disabled,
  style: extra = {},
}) {
  const bg =
    color === "yellow" ? Y[500] : color === "red" ? "#ef4444" : "#6b7280";
  const base = {
    height: sm ? 32 : 38,
    padding: sm ? "0 12px" : "0 16px",
    borderRadius: 9,
    border: "none",
    fontWeight: 700,
    fontSize: sm ? 12 : 13,
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
    opacity: disabled ? 0.5 : 1,
    ...extra,
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={
        outline
          ? {
              ...base,
              background: "#fff",
              border: `1.5px solid ${bg}`,
              color: bg,
            }
          : { ...base, background: bg, color: "#fff" }
      }
    >
      {children}
    </button>
  );
}

function SectionHead({ title, icon, action }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 18,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: Y[600] }}>{icon}</span>
        <h3 style={{ fontWeight: 800, fontSize: 16, color: "#111", margin: 0 }}>
          {title}
        </h3>
      </div>
      {action}
    </div>
  );
}

function Empty({ icon, title, sub }) {
  return (
    <div style={{ textAlign: "center", padding: "52px 0" }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: Y[100],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 12px",
          color: Y[600],
        }}
      >
        {icon}
      </div>
      <p style={{ fontWeight: 700, color: "#374151", margin: 0 }}>{title}</p>
      <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>{sub}</p>
    </div>
  );
}

function Toast({ toast }) {
  if (!toast.show) return null;
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        background: toast.type === "error" ? "#fef2f2" : Y[50],
        border: `1.5px solid ${toast.type === "error" ? "#fca5a5" : Y[300]}`,
        borderRadius: 12,
        padding: "12px 18px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        color: toast.type === "error" ? "#dc2626" : Y[800],
        fontWeight: 600,
        fontSize: 13,
        maxWidth: 320,
        animation: "slideUp .3s ease",
      }}
    >
      {toast.message}
    </div>
  );
}

// ─── Applications Tab ─────────────────────────────────────────────────────────
function ApplicationsTab({ applications, onReview }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filters = ["all", "pending", "accepted", "rejected"];

  const list = applications
    .filter((a) => filter === "all" || a.status === filter)
    .filter(
      (a) =>
        (a.email || "").toLowerCase().includes(search.toLowerCase()) ||
        (a.position || "").toLowerCase().includes(search.toLowerCase()),
    );

  return (
    <div>
      <SectionHead
        title="Player Applications"
        icon={<I.Apps />}
        action={
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div style={{ position: "relative" }}>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search…"
                style={{ ...iCls, width: 180, paddingLeft: 30 }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#ccc",
                }}
              >
                <I.Filter />
              </span>
            </div>
            <div
              style={{
                display: "flex",
                gap: 4,
                background: "#f3f4f6",
                padding: 3,
                borderRadius: 10,
              }}
            >
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 7,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: filter === f ? 700 : 500,
                    background: filter === f ? "#fff" : "transparent",
                    color: filter === f ? "#111" : "#9ca3af",
                    boxShadow:
                      filter === f ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                    transition: "all .15s",
                    textTransform: "capitalize",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {list.length === 0 ? (
        <Empty
          icon={<I.Apps />}
          title="No applications"
          sub="No applications match this filter."
        />
      ) : (
        list.map((app) => {
          const name = app.email?.split("@")[0] || "Applicant";
          return (
            <div
              key={app._id}
              style={{
                background: "#fff",
                borderRadius: 14,
                border: "1.5px solid #f3f4f6",
                padding: "14px 18px",
                marginBottom: 12,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <Avatar name={name} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontWeight: 700,
                      color: "#111",
                      fontSize: 14,
                      margin: 0,
                      truncate: true,
                    }}
                  >
                    {app.email}
                  </p>
                  <p
                    style={{
                      color: "#9ca3af",
                      fontSize: 12,
                      margin: "3px 0 0",
                    }}
                  >
                    <strong>{app.position}</strong> · Age {app.age} ·{" "}
                    {app.height}cm · {app.weight}kg · Prev: {app.previousTeam} ·
                    Contract: {app.contractDuration}mo
                  </p>
                </div>
                <Badge s={app.status} />
                {app.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <Btn sm onClick={() => onReview(app, "accepted")}>
                      <I.Check /> Accept
                    </Btn>
                    <Btn
                      sm
                      color="red"
                      outline
                      onClick={() => onReview(app, "rejected")}
                    >
                      <I.X /> Reject
                    </Btn>
                  </div>
                )}
              </div>
              {app.playingStyle && (
                <p
                  style={{
                    fontSize: 12,
                    color: "#6b7280",
                    margin: "10px 0 0",
                    padding: "8px 12px",
                    background: "#f9fafb",
                    borderRadius: 8,
                  }}
                >
                  "{app.playingStyle}"
                </p>
              )}
              {/* Photos */}
              {app.photos?.length > 0 && (
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  {app.photos.map((ph) => (
                    <img
                      key={ph.photoId}
                      src={`${API}/applications/${app._id}/photos/${ph.photoId}`}
                      alt="photo"
                      style={{
                        width: 56,
                        height: 56,
                        objectFit: "cover",
                        borderRadius: 8,
                        border: "1.5px solid #f0f0f0",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

// ─── Roster Tab ───────────────────────────────────────────────────────────────
function RosterTab({ squad, onTerminate }) {
  const [search, setSearch] = useState("");
  const filtered = squad.filter((c) => {
    const n = (c.player?.name || c.player?.email || "").toLowerCase();
    return (
      n.includes(search.toLowerCase()) ||
      (c.position || "").toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div>
      <SectionHead
        title="Active Squad"
        icon={<I.Roster />}
        action={
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search squad…"
            style={{ ...iCls, width: 200 }}
          />
        }
      />
      {filtered.length === 0 ? (
        <Empty
          icon={<I.Roster />}
          title="No players yet"
          sub="Accept applications to build your squad."
        />
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1.5px solid #f3f4f6" }}>
              {["Player", "Position", "Contract End", "Wage", ""].map((h) => (
                <th
                  key={h}
                  style={{
                    textAlign: "left",
                    padding: "8px 12px",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#9ca3af",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.contractId || c._id}
                style={{ borderBottom: "1px solid #f9fafb" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = Y[50])}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={{ padding: "12px" }}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <Avatar
                      name={c.player?.name || c.player?.email || "P"}
                      size={32}
                    />
                    <div>
                      <p
                        style={{
                          fontWeight: 600,
                          fontSize: 13,
                          color: "#111",
                          margin: 0,
                        }}
                      >
                        {c.player?.name ||
                          c.player?.email?.split("@")[0] ||
                          "—"}
                      </p>
                      <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>
                        {c.player?.email || ""}
                      </p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {c.position}
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {c.contractEnd
                    ? new Date(c.contractEnd).toLocaleDateString()
                    : "—"}
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {c.weeklyWage
                    ? `${c.currency || "KES"} ${c.weeklyWage}/wk`
                    : "—"}
                </td>
                <td style={{ padding: "12px" }}>
                  <Btn sm color="red" outline onClick={() => onTerminate(c)}>
                    <I.Trash /> Remove
                  </Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ─── Add form modal ───────────────────────────────────────────────────────────
function AddForm({ title, fields, onSave, onCancel, loading }) {
  const [vals, setVals] = useState(() =>
    fields.reduce((a, f) => ({ ...a, [f.key]: f.default ?? "" }), {}),
  );
  function set(k, v) {
    setVals((p) => ({ ...p, [k]: v }));
  }
  async function sub(e) {
    e.preventDefault();
    await onSave(vals);
  }

  return (
    <div
      style={{
        background: Y[50],
        border: `1.5px solid ${Y[200]}`,
        borderRadius: 14,
        padding: 20,
        marginBottom: 20,
      }}
    >
      <p
        style={{
          fontWeight: 700,
          fontSize: 14,
          color: Y[800],
          margin: "0 0 14px",
        }}
      >
        {title}
      </p>
      <form onSubmit={sub}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
        >
          {fields.map((f) => (
            <div key={f.key} style={f.full ? { gridColumn: "1/-1" } : {}}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#374151",
                  display: "block",
                  marginBottom: 5,
                }}
              >
                {f.label}
                {f.req ? " *" : ""}
              </label>
              {f.type === "select" ? (
                <select
                  value={vals[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  style={iCls}
                  required={f.req}
                >
                  {f.opts.map((o) => (
                    <option key={o.v} value={o.v}>
                      {o.l}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  value={vals[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  rows={2}
                  style={{
                    ...iCls,
                    height: "auto",
                    padding: "8px 12px",
                    resize: "none",
                  }}
                />
              ) : (
                <input
                  type={f.type || "text"}
                  placeholder={f.ph || ""}
                  value={vals[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  required={f.req}
                  style={iCls}
                />
              )}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <Btn disabled={loading}>{loading ? "Saving…" : "Save"}</Btn>
          <Btn outline color="red" onClick={onCancel}>
            Cancel
          </Btn>
        </div>
      </form>
    </div>
  );
}

// ─── Fixtures Tab ─────────────────────────────────────────────────────────────
function FixturesTab({ fixtures, onAdd, onDelete }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const fields = [
    { key: "opponent", label: "Opponent", req: true, ph: "e.g. Kisumu FC" },
    { key: "venue", label: "Venue", req: true, ph: "Stadium name" },
    { key: "date", label: "Date & Time", req: true, type: "datetime-local" },
    {
      key: "competition",
      label: "Competition",
      req: true,
      ph: "e.g. Premier League",
    },
    {
      key: "isHome",
      label: "Venue Type",
      type: "select",
      opts: [
        { v: "true", l: "Home" },
        { v: "false", l: "Away" },
      ],
      default: "true",
    },
    { key: "notes", label: "Notes", ph: "Optional notes" },
  ];

  const upcoming = fixtures
    .filter((f) => f.status === "scheduled" && new Date(f.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const past = fixtures
    .filter((f) => f.status === "played")
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const other = fixtures.filter(
    (f) => !["scheduled", "played"].includes(f.status),
  );

  async function save(v) {
    setBusy(true);
    try {
      await onAdd(v);
      setShow(false);
    } finally {
      setBusy(false);
    }
  }

  function FRow({ f }) {
    const d = new Date(f.date);
    return (
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          border: "1.5px solid #f3f4f6",
          padding: "14px 18px",
          marginBottom: 10,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 10,
            background: Y[100],
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <p
            style={{ fontSize: 10, fontWeight: 700, color: Y[700], margin: 0 }}
          >
            {d.toLocaleDateString("en", { month: "short" }).toUpperCase()}
          </p>
          <p
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: Y[800],
              margin: 0,
              lineHeight: 1,
            }}
          >
            {d.getDate()}
          </p>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{ fontWeight: 700, color: "#111", fontSize: 14, margin: 0 }}
          >
            vs {f.opponent}
          </p>
          <p style={{ color: "#9ca3af", fontSize: 12, margin: "2px 0 0" }}>
            {f.competition} · {f.venue} ·{" "}
            {d.toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
        {f.result?.homeGoals != null && (
          <div
            style={{
              fontWeight: 900,
              fontSize: 18,
              color: "#111",
              background: "#f9fafb",
              borderRadius: 8,
              padding: "4px 14px",
            }}
          >
            {f.result.homeGoals} – {f.result.awayGoals}
          </div>
        )}
        <Badge s={f.isHome ? "home" : "away"} />
        <Badge s={f.status} />
        <Btn sm color="red" outline onClick={() => onDelete(f._id)}>
          <I.Trash />
        </Btn>
      </div>
    );
  }

  return (
    <div>
      <SectionHead
        title="Fixtures"
        icon={<I.Fix />}
        action={
          <Btn onClick={() => setShow((s) => !s)}>
            <I.Plus /> Add Fixture
          </Btn>
        }
      />
      {show && (
        <AddForm
          title="New Fixture"
          fields={fields}
          onSave={save}
          onCancel={() => setShow(false)}
          loading={busy}
        />
      )}
      {fixtures.length === 0 && !show && (
        <Empty
          icon={<I.Fix />}
          title="No fixtures"
          sub="Add your first match fixture."
        />
      )}
      {upcoming.length > 0 && (
        <>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 8,
            }}
          >
            Upcoming
          </p>
          {upcoming.map((f) => (
            <FRow key={f._id} f={f} />
          ))}
        </>
      )}
      {past.length > 0 && (
        <>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              margin: "16px 0 8px",
            }}
          >
            Results
          </p>
          {past.map((f) => (
            <FRow key={f._id} f={f} />
          ))}
        </>
      )}
      {other.length > 0 && (
        <>
          {other.map((f) => (
            <FRow key={f._id} f={f} />
          ))}
        </>
      )}
    </div>
  );
}

// ─── Tournaments Tab ──────────────────────────────────────────────────────────
function TournamentsTab({ tournaments, onAdd, onDelete }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const fields = [
    { key: "name", label: "Tournament Name", req: true },
    { key: "organizer", label: "Organizer", req: true },
    { key: "venue", label: "Venue", req: true },
    { key: "prizePool", label: "Prize Pool", ph: "e.g. KES 500,000" },
    { key: "startDate", label: "Start Date", req: true, type: "date" },
    { key: "endDate", label: "End Date", req: true, type: "date" },
    { key: "description", label: "Description", type: "textarea", full: true },
  ];
  async function save(v) {
    setBusy(true);
    try {
      await onAdd(v);
      setShow(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <SectionHead
        title="Tournaments"
        icon={<I.Tour />}
        action={
          <Btn onClick={() => setShow((s) => !s)}>
            <I.Plus /> Register
          </Btn>
        }
      />
      {show && (
        <AddForm
          title="New Tournament"
          fields={fields}
          onSave={save}
          onCancel={() => setShow(false)}
          loading={busy}
        />
      )}
      {tournaments.length === 0 && !show && (
        <Empty
          icon={<I.Tour />}
          title="No tournaments"
          sub="Register a tournament to track progress."
        />
      )}
      {tournaments.map((t) => (
        <div
          key={t._id}
          style={{
            background: "#fff",
            borderRadius: 14,
            border: "1.5px solid #f3f4f6",
            padding: "16px 20px",
            marginBottom: 12,
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: Y[100],
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: Y[700],
              flexShrink: 0,
            }}
          >
            <I.Tour />
          </div>
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontWeight: 700,
                color: "#111",
                fontSize: 14,
                margin: 0,
              }}
            >
              {t.name}
            </p>
            <p style={{ color: "#9ca3af", fontSize: 12, margin: "3px 0 6px" }}>
              {t.organizer} · {t.venue}
            </p>
            <p style={{ fontSize: 12, color: "#6b7280", margin: 0 }}>
              {new Date(t.startDate).toLocaleDateString()} –{" "}
              {new Date(t.endDate).toLocaleDateString()}
              {t.prizePool && (
                <span
                  style={{ marginLeft: 10, color: Y[700], fontWeight: 600 }}
                >
                  🏆 {t.prizePool}
                </span>
              )}
            </p>
          </div>
          <Badge s={t.status || "upcoming"} />
          <Btn sm color="red" outline onClick={() => onDelete(t._id)}>
            <I.Trash />
          </Btn>
        </div>
      ))}
    </div>
  );
}

// ─── Formation Tab (drag-and-drop) ────────────────────────────────────────────
function FormationTab({ squad }) {
  const [formation, setFormation] = useState("4-3-3");
  const [placements, setPlacements] = useState({}); // slot index → player index in squad
  const [draggingSlot, setDraggingSlot] = useState(null); // slot being dragged from (or null if from bench)
  const [draggingBench, setDraggingBench] = useState(null); // bench player index
  const [dragOver, setDragOver] = useState(null);
  const pitchRef = useRef(null);

  const dots = FORMATIONS[formation];

  // Reset placements when formation changes
  useEffect(() => {
    const p = {};
    squad.slice(0, 11).forEach((_, i) => {
      p[i] = i;
    });
  }, [formation, squad]);

  const assigned = new Set(Object.values(placements));

  function getPlayerAt(slot) {
    const idx = placements[slot];
    return idx !== undefined ? squad[idx] : null;
  }

  function playerName(p) {
    if (!p) return null;
    return (p.player?.name || p.player?.email || "Player")
      .split(" ")[0]
      .slice(0, 8);
  }

  // Slot drop
  function onDropSlot(targetSlot) {
    if (draggingSlot !== null) {
      // Swap two slots
      setPlacements((prev) => {
        const n = { ...prev };
        const a = prev[draggingSlot],
          b = prev[targetSlot];
        if (a !== undefined) n[targetSlot] = a;
        else delete n[targetSlot];
        if (b !== undefined) n[draggingSlot] = b;
        else delete n[draggingSlot];
        return n;
      });
    } else if (draggingBench !== null) {
      // Bench → slot

      setPlacements((prev) => {
        const n = { ...prev };
        n[targetSlot] = draggingBench;
        // Remove bench player from any other slot
        Object.keys(n).forEach((k) => {
          if (+k !== targetSlot && n[k] === draggingBench) delete n[k];
        });
        return n;
      });
    }
    setDraggingSlot(null);
    setDraggingBench(null);
    setDragOver(null);
  }

  // Bench drop (remove from pitch)
  function onDropBench() {
    if (draggingSlot !== null) {
      setPlacements((prev) => {
        const n = { ...prev };
        delete n[draggingSlot];
        return n;
      });
    }
    setDraggingSlot(null);
    setDraggingBench(null);
    setDragOver(null);
  }

  const FORM_KEYS = Object.keys(FORMATIONS);

  return (
    <div>
      {/* Formation picker */}
      <SectionHead
        title="Team Formation"
        icon={<I.Form />}
        action={
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {FORM_KEYS.map((f) => (
              <button
                key={f}
                onClick={() => setFormation(f)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  border: `1.5px solid ${formation === f ? Y[500] : "#e5e7eb"}`,
                  background: formation === f ? Y[500] : "#fff",
                  color: formation === f ? "#fff" : "#6b7280",
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: "pointer",
                  transition: "all .15s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div
        style={{
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        {/* ── PITCH ── */}
        <div
          ref={pitchRef}
          style={{
            position: "relative",
            width: 340,
            height: 490,
            background: "#15803d",
            borderRadius: 18,
            overflow: "hidden",
            flexShrink: 0,
            boxShadow: "0 6px 28px rgba(0,0,0,0.22)",
          }}
        >
          {/* Grass stripes */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: i * 55,
                height: 54,
                background: i % 2 === 0 ? "rgba(0,0,0,0.06)" : "transparent",
                pointerEvents: "none",
              }}
            />
          ))}
          {/* Pitch lines SVG */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
            viewBox="0 0 340 490"
            preserveAspectRatio="none"
          >
            <rect
              x="14"
              y="14"
              width="312"
              height="462"
              rx="4"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <line
              x1="14"
              y1="245"
              x2="326"
              y2="245"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <circle
              cx="170"
              cy="245"
              r="42"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <circle cx="170" cy="245" r="3" fill="rgba(255,255,255,0.5)" />
            <rect
              x="96"
              y="14"
              width="148"
              height="62"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <rect
              x="124"
              y="14"
              width="92"
              height="34"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <rect
              x="96"
              y="414"
              width="148"
              height="62"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
            <rect
              x="124"
              y="452"
              width="92"
              height="34"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Player slots */}
          {dots.map((dot, slotIdx) => {
            const player = getPlayerAt(slotIdx);
            const isOver = dragOver === slotIdx;
            const px = (dot.x / 100) * 340;
            const py = (dot.y / 100) * 490;

            return (
              <div
                key={slotIdx}
                draggable
                onDragStart={() => {
                  setDraggingSlot(slotIdx);
                  setDraggingBench(null);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(slotIdx);
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  onDropSlot(slotIdx);
                }}
                onDragEnd={() => {
                  setDraggingSlot(null);
                  setDragOver(null);
                }}
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  transform: "translate(-50%,-50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  cursor: "grab",
                  userSelect: "none",
                  zIndex: draggingSlot === slotIdx ? 10 : 1,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: player
                      ? Y[400]
                      : isOver
                        ? Y[300]
                        : "rgba(255,255,255,0.18)",
                    border: `2.5px solid ${player ? Y[600] : isOver ? Y[500] : "rgba(255,255,255,0.45)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 800,
                    color: player ? Y[900] : "rgba(255,255,255,0.75)",
                    boxShadow: player ? "0 2px 10px rgba(0,0,0,0.3)" : "none",
                    transition: "all .2s",
                    opacity: draggingSlot === slotIdx ? 0.5 : 1,
                  }}
                >
                  {player
                    ? (player.player?.name || "P").slice(0, 2).toUpperCase()
                    : dot.pos}
                </div>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.9)",
                    textShadow: "0 1px 3px rgba(0,0,0,.6)",
                    whiteSpace: "nowrap",
                    maxWidth: 52,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {player ? playerName(player) : dot.pos}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── BENCH ── */}
        <div style={{ flex: 1, minWidth: 180 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            Bench — drag to pitch
          </p>

          {/* Bench drop zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              onDropBench();
            }}
            style={{
              minHeight: 60,
              background: "#f9fafb",
              borderRadius: 12,
              border: `2px dashed #e5e7eb`,
              padding: 8,
              marginBottom: 12,
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: "#d1d5db",
                textAlign: "center",
                margin: "8px 0",
              }}
            >
              Drop here to remove from pitch
            </p>
          </div>

          {squad.length === 0 && (
            <p style={{ fontSize: 13, color: "#9ca3af" }}>
              No squad members yet.
            </p>
          )}

          {squad.map((c, i) => {
            const onPitch = assigned.has(i);
            const name =
              c.player?.name || c.player?.email?.split("@")[0] || "Player";
            return (
              <div
                key={c.contractId || i}
                draggable={!onPitch}
                onDragStart={() => {
                  setDraggingBench(i);
                  setDraggingSlot(null);
                }}
                onDragEnd={() => {
                  setDraggingBench(null);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  borderRadius: 10,
                  marginBottom: 6,
                  cursor: onPitch ? "default" : "grab",
                  background: onPitch ? Y[50] : "#fff",
                  border: `1.5px solid ${onPitch ? Y[200] : "#f3f4f6"}`,
                  opacity: draggingBench === i ? 0.4 : 1,
                  transition: "all .15s",
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: onPitch ? Y[300] : Y[100],
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 10,
                    color: onPitch ? Y[800] : Y[600],
                    flexShrink: 0,
                  }}
                >
                  {name.slice(0, 2).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#111",
                      margin: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {name}
                  </p>
                  <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>
                    {c.position}
                  </p>
                </div>
                {onPitch && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: Y[700],
                      background: Y[100],
                      padding: "2px 8px",
                      borderRadius: 20,
                    }}
                  >
                    On pitch
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "#9ca3af",
          marginTop: 16,
        }}
      >
        Drag players from bench onto the pitch · Drag between slots to swap ·{" "}
        {formation} formation
      </p>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CaptainDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeTab, setActiveTab] = useState("Applications");
  const [squad, setSquad] = useState([]);
  const [applications, setApplications] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    async function load() {
      const [s, a, f, t] = await Promise.allSettled([
        req("/team/squad"),
        req("/applications"),
        req("/team/fixtures"),
        req("/team/tournaments"),
      ]);
      setSquad(s.status === "fulfilled" ? (s.value.squad ?? []) : []);
      setApplications(
        a.status === "fulfilled" ? (a.value.applications ?? []) : [],
      );
      setFixtures(f.status === "fulfilled" ? (f.value.fixtures ?? []) : []);
      setTournaments(
        t.status === "fulfilled" ? (t.value.tournaments ?? []) : [],
      );
      setLoading(false);
    }
    load();
  }, []);

  function toast_(msg, type = "success") {
    setToast({ show: true, message: msg, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3500);
  }

  async function handleReview(app, decision) {
    try {
      await req(`/applications/${app._id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ decision }),
      });
      setApplications((prev) =>
        prev.map((a) => (a._id === app._id ? { ...a, status: decision } : a)),
      );
      toast_(`Application ${decision}.`);
    } catch (e) {
      toast_(e.message, "error");
    }
  }

  async function handleTerminate(contract) {
    if (!confirm("Remove this player from squad?")) return;
    try {
      await req(`/team/contracts/${contract.contractId}/terminate`, {
        method: "PATCH",
        body: "{}",
      });
      setSquad((prev) =>
        prev.filter((c) => c.contractId !== contract.contractId),
      );
      toast_("Player removed.");
    } catch (e) {
      toast_(e.message, "error");
    }
  }

  async function handleAddFixture(form) {
    const d = await req("/team/fixtures", {
      method: "POST",
      body: JSON.stringify(form),
    });
    setFixtures((prev) => [...prev, d.fixture || d]);
    toast_("Fixture added.");
  }

  async function handleDeleteFixture(id) {
    try {
      await req(`/team/fixtures/${id}`, { method: "DELETE" });
      setFixtures((prev) => prev.filter((f) => f._id !== id));
      toast_("Fixture removed.");
    } catch (e) {
      toast_(e.message, "error");
    }
  }

  async function handleAddTournament(form) {
    const d = await req("/team/tournaments", {
      method: "POST",
      body: JSON.stringify(form),
    });
    setTournaments((prev) => [...prev, d.tournament || d]);
    toast_("Tournament registered.");
  }

  async function handleDeleteTournament(id) {
    try {
      await req(`/team/tournaments/${id}`, { method: "DELETE" });
      setTournaments((prev) => prev.filter((t) => t._id !== id));
      toast_("Removed.");
    } catch (e) {
      toast_(e.message, "error");
    }
  }

  const NAV = [
    { label: "Dashboard", icon: <I.Dash />, tab: null },
    { label: "Team Roster", icon: <I.Roster />, tab: "Roster" },
    { label: "Applications", icon: <I.Apps />, tab: "Applications" },
    { label: "Fixtures", icon: <I.Fix />, tab: "Fixtures" },
    { label: "Tournaments", icon: <I.Tour />, tab: "Tournaments" },
    { label: "Formation", icon: <I.Form />, tab: "Formation" },
  ];

  const TABS = [
    "Applications",
    "Roster",
    "Fixtures",
    "Tournaments",
    "Formation",
  ];
  const pendingCount = applications.filter(
    (a) => a.status === "pending",
  ).length;

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f9fafb",
        fontFamily: "'Outfit',sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} @keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 240,
          background: "#fff",
          borderRight: "1.5px solid #f3f4f6",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            padding: "22px 20px 16px",
            borderBottom: "1px solid #f3f4f6",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: Y[500],
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
            }}
          >
            <I.Ball />
          </div>
          <div>
            <p
              style={{
                fontWeight: 900,
                fontSize: 15,
                color: "#111",
                margin: 0,
              }}
            >
              FootballHub
            </p>
            <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>
              Captain Panel
            </p>
          </div>
        </div>
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: Y[600],
            padding: "18px 20px 8px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Captain Dashboard
        </p>
        <nav style={{ padding: "0 10px", flex: 1 }}>
          {NAV.map(({ label, icon, tab }) => {
            const active = activePage === label;
            return (
              <button
                key={label}
                onClick={() => {
                  setActivePage(label);
                  if (tab) setActiveTab(tab);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  marginBottom: 2,
                  background: active ? Y[500] : "transparent",
                  color: active ? "#fff" : "#6b7280",
                  fontWeight: active ? 700 : 500,
                  fontSize: 14,
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all .15s",
                  position: "relative",
                }}
              >
                {icon}
                <span style={{ flex: 1 }}>{label}</span>
                {label === "Applications" && pendingCount > 0 && (
                  <span
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 800,
                      padding: "1px 6px",
                      borderRadius: 20,
                    }}
                  >
                    {pendingCount}
                  </span>
                )}
                {active && <I.Arrow />}
              </button>
            );
          })}
        </nav>
        <div
          style={{ padding: "12px 10px 20px", borderTop: "1px solid #f3f4f6" }}
        >
          <button
            onClick={() => {
              localStorage.removeItem("fh_token");
              window.location.href = "/signin";
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              width: "100%",
              padding: "10px 12px",
              borderRadius: 10,
              background: "transparent",
              color: "#9ca3af",
              fontWeight: 500,
              fontSize: 14,
              border: "none",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <I.Out /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main
        style={{ flex: 1, padding: "32px 36px", overflow: "auto", minWidth: 0 }}
      >
        <div style={{ marginBottom: 28 }}>
          <h1
            style={{ fontSize: 24, fontWeight: 900, color: "#111", margin: 0 }}
          >
            Captain Dashboard
          </h1>
          <p style={{ color: "#9ca3af", fontSize: 14, margin: "4px 0 0" }}>
            Manage your team, verify players, set fixtures and formations
          </p>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: 14,
            marginBottom: 28,
            flexWrap: "wrap",
          }}
        >
          <StatCard
            label="Active Players"
            value={loading ? "—" : squad.length}
            icon={<I.Roster />}
            accent={Y[500]}
          />
          <StatCard
            label="Pending Applications"
            value={loading ? "—" : pendingCount}
            icon={<I.Apps />}
            accent="#ef4444"
          />
          <StatCard
            label="Fixtures"
            value={loading ? "—" : fixtures.length}
            icon={<I.Fix />}
            accent="#6b7280"
          />
          <StatCard
            label="Tournaments"
            value={loading ? "—" : tournaments.length}
            icon={<I.Tour />}
            accent="#6b7280"
          />
        </div>

        {/* Tab bar */}
        <div
          style={{
            display: "inline-flex",
            background: "#f3f4f6",
            borderRadius: 12,
            padding: 4,
            gap: 2,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((tab) => {
            const a = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setActivePage("Dashboard");
                }}
                style={{
                  padding: "8px 16px",
                  borderRadius: 9,
                  border: "none",
                  background: a ? "#fff" : "transparent",
                  color: a ? "#111" : "#9ca3af",
                  fontWeight: a ? 700 : 500,
                  fontSize: 13,
                  cursor: "pointer",
                  boxShadow: a ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  transition: "all .15s",
                  position: "relative",
                }}
              >
                {tab}
                {tab === "Applications" && pendingCount > 0 && (
                  <span
                    style={{
                      marginLeft: 6,
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 800,
                      padding: "1px 6px",
                      borderRadius: 20,
                    }}
                  >
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: "1.5px solid #f3f4f6",
            padding: "22px 26px",
            boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          }}
        >
          {loading ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  border: `4px solid ${Y[200]}`,
                  borderTopColor: Y[500],
                  borderRadius: "50%",
                  margin: "0 auto",
                  animation: "spin .8s linear infinite",
                }}
              />
            </div>
          ) : (
            <>
              {activeTab === "Applications" && (
                <ApplicationsTab
                  applications={applications}
                  onReview={handleReview}
                />
              )}
              {activeTab === "Roster" && (
                <RosterTab squad={squad} onTerminate={handleTerminate} />
              )}
              {activeTab === "Fixtures" && (
                <FixturesTab
                  fixtures={fixtures}
                  onAdd={handleAddFixture}
                  onDelete={handleDeleteFixture}
                />
              )}
              {activeTab === "Tournaments" && (
                <TournamentsTab
                  tournaments={tournaments}
                  onAdd={handleAddTournament}
                  onDelete={handleDeleteTournament}
                />
              )}
              {activeTab === "Formation" && <FormationTab squad={squad} />}
            </>
          )}
        </div>
      </main>

      <Toast toast={toast} />
    </div>
  );
}
