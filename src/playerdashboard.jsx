import { useState, useEffect } from "react";

// ─── API ──────────────────────────────────────────────────────────────────────
const API = import.meta?.env?.VITE_API_URL || "http://localhost:3000";

function authH() {
  const t = localStorage.getItem("fh_token");
  return t
    ? { Authorization: `Bearer ${t}`, "Content-Type": "application/json" }
    : { "Content-Type": "application/json" };
}

async function get(path) {
  const res = await fetch(`${API}${path}`, { headers: authH() });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.error || "Failed");
  return d;
}

// ─── Theme colours ────────────────────────────────────────────────────────────
// Primary accent = green (matching the screenshot exactly)
const G = {
  50: "#f0fdf4",
  100: "#dcfce7",
  200: "#bbf7d0",
  400: "#dfc021",
  500: "#eab308",
  600: "#fedf19",
  700: "#d4ea46",
  800: "#dfa213",
};

// Yellow-500 used for the brand logo only
const BRAND = "#eab308";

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
const Ic = {
  Dashboard: () => (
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
  Calendar: () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  CalSm: () => (
    <svg
      width="16"
      height="16"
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
  Trophy: () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
      <polyline points="7.5 4.5 6 3 3 6 4.5 7.5" />
      <polyline points="14 21 21 14 22 17 17 22" />
    </svg>
  ),
  TrophySm: () => (
    <svg
      width="16"
      height="16"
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
  Shield: () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  People: () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  PeopleSm: () => (
    <svg
      width="16"
      height="16"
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
  SignOut: () => (
    <svg
      width="16"
      height="16"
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
  ChevronRight: () => (
    <svg
      width="13"
      height="13"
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
  MapPin: () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Clock: () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  CalBig: () => (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function StatusChip({ s }) {
  const map = {
    scheduled: { bg: "#f0fdf4", c: G[700], t: "Scheduled" },
    played: { bg: "#f3f4f6", c: "#6b7280", t: "Played" },
    postponed: { bg: "#fce7f3", c: "#be185d", t: "Postponed" },
    cancelled: { bg: "#fee2e2", c: "#dc2626", t: "Cancelled" },
    home: { bg: "#dbeafe", c: "#1d4ed8", t: "Home" },
    away: { bg: "#fce7f3", c: "#be185d", t: "Away" },
    upcoming: { bg: G[50], c: G[700], t: "Upcoming" },
    ongoing: { bg: "#dbeafe", c: "#1d4ed8", t: "Ongoing" },
    completed: { bg: G[100], c: G[700], t: "Completed" },
    win: { bg: G[100], c: G[700], t: "Win" },
    draw: { bg: "#fef9c3", c: "#a16207", t: "Draw" },
    loss: { bg: "#fee2e2", c: "#dc2626", t: "Loss" },
  };
  const b = map[s] || { bg: "#f3f4f6", c: "#6b7280", t: s || "—" };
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

// ─── Stat card — matches screenshot layout ────────────────────────────────────
function StatCard({ label, value, sub, icon }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        background: "#fff",
        borderRadius: 16,
        border: "1px solid #ebebeb",
        padding: "22px 22px 18px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 12,
          background: G[50],
          color: G[600],
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 16,
        }}
      >
        {icon}
      </div>
      <p
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          margin: "0 0 4px",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 34,
          fontWeight: 900,
          color: "#111",
          margin: "0 0 4px",
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      {sub && (
        <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>{sub}</p>
      )}
    </div>
  );
}

// ─── Filter pill — green active (matching screenshot) ─────────────────────────
function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "7px 16px",
        borderRadius: 20,
        border: "none",
        cursor: "pointer",
        fontSize: 13,
        fontWeight: active ? 700 : 500,
        background: active ? G[500] : "transparent",
        color: active ? "#fff" : "#6b7280",
        transition: "all .15s",
      }}
    >
      {label}
    </button>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function Empty({ icon, title, sub }) {
  return (
    <div style={{ textAlign: "center", padding: "64px 0" }}>
      <div style={{ color: "#9ca3af", marginBottom: 14 }}>{icon}</div>
      <p
        style={{
          fontWeight: 800,
          color: "#111",
          fontSize: 16,
          margin: "0 0 6px",
        }}
      >
        {title}
      </p>
      <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>{sub}</p>
    </div>
  );
}

// ─── Fixtures tab ─────────────────────────────────────────────────────────────
function FixturesTab({ fixtures }) {
  const [typeF, setTypeF] = useState("All Types");
  const [statusF, setStatusF] = useState("All Status");

  const now = new Date();

  const list = fixtures.filter((f) => {
    const comp = (f.competition || "").toLowerCase();
    const isTour =
      comp.includes("cup") ||
      comp.includes("tournament") ||
      comp.includes("league") ||
      comp.includes("championship");
    const matchType =
      typeF === "All Types" ? true : typeF === "Tournament" ? isTour : !isTour;
    const matchStatus =
      statusF === "All Status"
        ? true
        : statusF === "Upcoming"
          ? new Date(f.date) >= now && f.status === "scheduled"
          : new Date(f.date) < now || f.status === "played";
    return matchType && matchStatus;
  });

  return (
    <div>
      {/* Filter row */}
      <div
        style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}
      >
        <div
          style={{
            display: "flex",
            background: "#f3f4f6",
            borderRadius: 24,
            padding: "3px 4px",
          }}
        >
          {["All Types", "Tournament", "Friendly"].map((o) => (
            <FilterPill
              key={o}
              label={o}
              active={typeF === o}
              onClick={() => setTypeF(o)}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            background: "#f3f4f6",
            borderRadius: 24,
            padding: "3px 4px",
          }}
        >
          {["All Status", "Upcoming", "Past"].map((o) => (
            <FilterPill
              key={o}
              label={o}
              active={statusF === o}
              onClick={() => setStatusF(o)}
            />
          ))}
        </div>
      </div>

      {/* List */}
      {list.length === 0 ? (
        <Empty
          icon={<Ic.CalBig />}
          title="No fixtures found"
          sub="No fixtures match the selected filters."
        />
      ) : (
        list.map((f) => {
          const d = new Date(f.date);
          const isUp = d >= now && f.status === "scheduled";
          return (
            <div
              key={f._id}
              style={{
                background: "#fff",
                borderRadius: 14,
                border: "1px solid #ebebeb",
                padding: "16px 20px",
                marginBottom: 10,
                display: "flex",
                alignItems: "center",
                gap: 16,
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              {/* Date tile */}
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 12,
                  background: isUp ? G[500] : "#f3f4f6",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <p
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: isUp ? "#fff" : G[600],
                    margin: 0,
                    textTransform: "uppercase",
                  }}
                >
                  {d.toLocaleDateString("en", { month: "short" })}
                </p>
                <p
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: isUp ? "#fff" : "#374151",
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  {d.getDate()}
                </p>
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 5,
                  }}
                >
                  <p
                    style={{
                      fontWeight: 800,
                      color: "#111",
                      fontSize: 15,
                      margin: 0,
                    }}
                  >
                    vs {f.opponent}
                  </p>
                  {isUp && (
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: "#fff",
                        background: G[500],
                        padding: "2px 8px",
                        borderRadius: 20,
                      }}
                    >
                      NEXT
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      color: "#9ca3af",
                    }}
                  >
                    <Ic.MapPin />
                    {f.venue}
                  </span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      color: "#9ca3af",
                    }}
                  >
                    <Ic.Clock />
                    {d.toLocaleTimeString("en", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {f.competition && (
                    <span style={{ fontSize: 12, color: "#9ca3af" }}>
                      {f.competition}
                    </span>
                  )}
                </div>
              </div>

              {/* Score */}
              {f.status === "played" && f.result?.homeGoals != null && (
                <div style={{ textAlign: "center", flexShrink: 0 }}>
                  <p
                    style={{
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#111",
                      margin: "0 0 3px",
                      lineHeight: 1,
                    }}
                  >
                    {f.result.homeGoals} – {f.result.awayGoals}
                  </p>
                  {f.result.outcome && <StatusChip s={f.result.outcome} />}
                </div>
              )}

              {/* Badges */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  alignItems: "flex-end",
                  flexShrink: 0,
                }}
              >
                <StatusChip s={f.isHome ? "home" : "away"} />
                <StatusChip s={f.status} />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ─── Team Roster tab ──────────────────────────────────────────────────────────
function RosterTab({ squad, myId }) {
  const [search, setSearch] = useState("");

  const POS_BG = { GK: "#fef9c3", DEF: "#dbeafe", MID: G[50], FWD: "#fee2e2" };
  const POS_FG = { GK: "#a16207", DEF: "#1d4ed8", MID: G[700], FWD: "#dc2626" };

  function pg(pos = "") {
    const p = pos.toLowerCase();
    if (p === "goalkeeper") return "GK";
    if (p.includes("back") || p === "cb" || p === "lb" || p === "rb")
      return "DEF";
    if (p.includes("midfielder") || p === "cm" || p === "dm" || p === "am")
      return "MID";
    return "FWD";
  }

  const filtered = squad.filter((c) => {
    const n = (c.player?.name || c.player?.email || "").toLowerCase();
    return (
      n.includes(search.toLowerCase()) ||
      (c.position || "").toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <p style={{ fontWeight: 800, fontSize: 15, color: "#111", margin: 0 }}>
          Squad ({filtered.length} players)
        </p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search players…"
          style={{
            height: 38,
            border: "1.5px solid #e5e7eb",
            borderRadius: 10,
            padding: "0 12px",
            fontSize: 13,
            outline: "none",
            width: 200,
            background: "#fafafa",
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <Empty
          icon={<Ic.People />}
          title="No players found"
          sub="Your squad is empty or no one matches the search."
        />
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: 12,
          }}
        >
          {filtered.map((c, i) => {
            const name =
              c.player?.name || c.player?.email?.split("@")[0] || "Player";
            const isMe = c.player?._id === myId;
            const g = pg(c.position);
            return (
              <div
                key={c.contractId || i}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  border: `1.5px solid ${isMe ? G[400] : "#ebebeb"}`,
                  padding: "14px 16px",
                  boxShadow: isMe
                    ? `0 0 0 3px ${G[100]}`
                    : "0 1px 4px rgba(0,0,0,0.04)",
                  position: "relative",
                }}
              >
                {isMe && (
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      fontSize: 10,
                      fontWeight: 800,
                      color: G[700],
                      background: G[100],
                      padding: "2px 8px",
                      borderRadius: 20,
                    }}
                  >
                    You
                  </span>
                )}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: isMe ? G[400] : G[100],
                      color: isMe ? "#fff" : G[700],
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: 14,
                      flexShrink: 0,
                    }}
                  >
                    {name.slice(0, 2).toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: 700,
                        color: "#111",
                        fontSize: 14,
                        margin: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {name}
                    </p>
                    <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>
                      {c.player?.email || ""}
                    </p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: 20,
                      background: POS_BG[g] || "#f3f4f6",
                      color: POS_FG[g] || "#374151",
                    }}
                  >
                    {g} · {c.position}
                  </span>
                  {c.contractEnd && (
                    <span
                      style={{
                        fontSize: 11,
                        color: "#9ca3af",
                        padding: "3px 8px",
                        borderRadius: 20,
                        background: "#f9fafb",
                      }}
                    >
                      Until {new Date(c.contractEnd).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Tournaments tab ──────────────────────────────────────────────────────────
function TournamentsTab({ tournaments }) {
  return (
    <div>
      {tournaments.length === 0 ? (
        <Empty
          icon={<Ic.CalBig />}
          title="No tournaments"
          sub="Your team hasn't registered for any tournaments yet."
        />
      ) : (
        tournaments.map((t) => (
          <div
            key={t._id}
            style={{
              background: "#fff",
              borderRadius: 14,
              border: "1px solid #ebebeb",
              padding: "18px 22px",
              marginBottom: 14,
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: G[50],
                  color: G[600],
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Ic.Trophy />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <p
                    style={{
                      fontWeight: 800,
                      color: "#111",
                      fontSize: 15,
                      margin: 0,
                    }}
                  >
                    {t.name}
                  </p>
                  <StatusChip s={t.status || "upcoming"} />
                </div>
                <p
                  style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 8px" }}
                >
                  {t.organizer} · {t.venue}
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      color: "#6b7280",
                    }}
                  >
                    <Ic.Clock />
                    {new Date(t.startDate).toLocaleDateString()} –{" "}
                    {new Date(t.endDate).toLocaleDateString()}
                  </span>
                  {t.prizePool && (
                    <span
                      style={{ fontSize: 12, fontWeight: 700, color: G[700] }}
                    >
                      🏆 {t.prizePool}
                    </span>
                  )}
                </div>
              </div>
            </div>
            {t.rounds?.length > 0 && (
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: "1px solid #f3f4f6",
                }}
              >
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#9ca3af",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    margin: "0 0 10px",
                  }}
                >
                  Results
                </p>
                {t.rounds.map((r, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "8px 12px",
                      background: "#f9fafb",
                      borderRadius: 10,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: G[700],
                        minWidth: 90,
                      }}
                    >
                      {r.round}
                    </span>
                    <span style={{ fontSize: 12, color: "#374151", flex: 1 }}>
                      vs {r.opponent}
                    </span>
                    {r.homeGoals != null && (
                      <span
                        style={{ fontWeight: 800, fontSize: 14, color: "#111" }}
                      >
                        {r.homeGoals} – {r.awayGoals}
                      </span>
                    )}
                    {r.outcome && <StatusChip s={r.outcome} />}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

// ─── Formation tab (read-only pitch) ─────────────────────────────────────────
function FormationTab({ squad, formation }) {
  const key = formation || "4-3-3";
  const dots = FORMATIONS[key] || FORMATIONS["4-3-3"];
  const players = squad.slice(0, 11);

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <p style={{ fontWeight: 800, fontSize: 15, color: "#111", margin: 0 }}>
          Team Formation
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#9ca3af" }}>Set by captain</span>
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 20,
              background: G[500],
              color: "#fff",
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            {key}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 28,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        {/* Pitch */}
        <div
          style={{
            position: "relative",
            width: 310,
            height: 448,
            background: "#166534",
            borderRadius: 18,
            overflow: "hidden",
            flexShrink: 0,
            boxShadow: "0 6px 28px rgba(0,0,0,0.22)",
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: i * 56,
                height: 55,
                background: i % 2 === 0 ? "rgba(0,0,0,0.07)" : "transparent",
                pointerEvents: "none",
              }}
            />
          ))}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
            viewBox="0 0 310 448"
            preserveAspectRatio="none"
          >
            <rect
              x="12"
              y="12"
              width="286"
              height="424"
              rx="3"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <line
              x1="12"
              y1="224"
              x2="298"
              y2="224"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <circle
              cx="155"
              cy="224"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <circle cx="155" cy="224" r="3" fill="rgba(255,255,255,0.4)" />
            <rect
              x="88"
              y="12"
              width="134"
              height="56"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <rect
              x="112"
              y="12"
              width="86"
              height="30"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <rect
              x="88"
              y="380"
              width="134"
              height="56"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
            <rect
              x="112"
              y="418"
              width="86"
              height="30"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.5"
            />
          </svg>
          {dots.map((dot, idx) => {
            const pl = players[idx];
            const name = pl ? (pl.player?.name || "P").split(" ")[0] : null;
            const px = (dot.x / 100) * 310;
            const py = (dot.y / 100) * 448;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  transform: "translate(-50%,-50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: pl ? G[400] : "rgba(255,255,255,0.15)",
                    border: `2.5px solid ${pl ? G[600] : "rgba(255,255,255,0.35)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    fontWeight: 800,
                    color: pl ? "#fff" : "rgba(255,255,255,0.6)",
                    boxShadow: pl ? "0 2px 8px rgba(0,0,0,0.25)" : "none",
                  }}
                >
                  {pl
                    ? (pl.player?.name || "P").slice(0, 2).toUpperCase()
                    : dot.pos}
                </div>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.9)",
                    textShadow: "0 1px 3px rgba(0,0,0,.6)",
                    whiteSpace: "nowrap",
                    maxWidth: 50,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {name || dot.pos}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ flex: 1, minWidth: 160 }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#9ca3af",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              margin: "0 0 14px",
            }}
          >
            Starting XI
          </p>
          {dots.map((dot, idx) => {
            const pl = players[idx];
            const name = pl
              ? pl.player?.name || pl.player?.email?.split("@")[0] || "Player"
              : null;
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: pl ? G[400] : G[50],
                    border: `2px solid ${pl ? G[500] : G[200]}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    fontWeight: 800,
                    color: pl ? "#fff" : G[600],
                    flexShrink: 0,
                  }}
                >
                  {pl
                    ? (pl.player?.name || "P").slice(0, 2).toUpperCase()
                    : dot.pos}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: pl ? "#111" : "#9ca3af",
                      margin: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {name || "—"}
                  </p>
                  <p
                    style={{
                      fontSize: 10,
                      color: G[600],
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {dot.pos}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "#bbb",
          marginTop: 16,
        }}
      >
        Formation is managed by your captain · {players.length}/11 filled
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function PlayerDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeTab, setActiveTab] = useState("Fixtures");

  const [me, setMe] = useState(null);
  const [squad, setSquad] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [formation, setFormation] = useState("4-3-3");
  const [loading, setLoading] = useState(true);
  const [teamName, setTeamName] = useState("Connect");

  useEffect(() => {
    async function load() {
      const [meD, sqD, fxD, trD, fmD] = await Promise.allSettled([
        get("/auth/me"),
        get("/team/squad"),
        get("/team/fixtures"),
        get("/team/tournaments"),
        get("/team/formation"),
      ]);
      if (meD.status === "fulfilled") {
        const u = meD.value.user || meD.value;
        setMe(u);
        if (u?.team?.name) setTeamName(u.team.name);
      }
      if (sqD.status === "fulfilled") {
        setSquad(sqD.value.squad ?? []);
        if (sqD.value.team?.name) setTeamName(sqD.value.team.name);
      }
      if (fxD.status === "fulfilled") setFixtures(fxD.value.fixtures ?? []);
      if (trD.status === "fulfilled")
        setTournaments(trD.value.tournaments ?? []);
      if (fmD.status === "fulfilled" && fmD.value?.formation)
        setFormation(fmD.value.formation);
      setLoading(false);
    }
    load();
  }, []);

  const now = new Date();
  const upcoming = fixtures.filter(
    (f) => new Date(f.date) >= now && f.status === "scheduled",
  );
  const friendly = fixtures.filter((f) => {
    const c = (f.competition || "").toLowerCase();
    return (
      !c.includes("cup") &&
      !c.includes("league") &&
      !c.includes("championship") &&
      !c.includes("tournament")
    );
  });

  const NAV = [
    { label: "Dashboard", icon: <Ic.Dashboard />, tab: null },
    { label: "Fixtures", icon: <Ic.CalSm />, tab: "Fixtures" },
    { label: "Tournaments", icon: <Ic.TrophySm />, tab: "Tournaments" },
    { label: "My Team", icon: <Ic.PeopleSm />, tab: "Roster" },
  ];

  const TABS = [
    { key: "Fixtures", label: "Fixtures" },
    { key: "Roster", label: "Team Roster" },
    { key: "Tournaments", label: "Tournaments" },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f5f5",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 248,
          background: "#fff",
          borderRight: "1px solid #ebebeb",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
        }}
      >
        {/* Brand */}
        <div
          style={{
            padding: "20px 18px 16px",
            borderBottom: "1px solid #ebebeb",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: BRAND,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
            }}
          >
            <Ic.Ball />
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
            <p style={{ fontSize: 12, color: "#9ca3af", margin: 0 }}>
              {teamName}
            </p>
          </div>
        </div>

        {/* Section label */}
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: G[600],
            padding: "18px 18px 8px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Player Dashboard
        </p>

        {/* Nav items */}
        <nav style={{ padding: "0 8px", flex: 1 }}>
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
                  gap: 11,
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 10,
                  marginBottom: 2,
                  background: active ? G[500] : "transparent",
                  color: active ? "#fff" : "#6b7280",
                  fontWeight: active ? 700 : 500,
                  fontSize: 14,
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all .15s",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = G[50];
                    e.currentTarget.style.color = G[700];
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#6b7280";
                  }
                }}
              >
                {icon}
                <span style={{ flex: 1 }}>{label}</span>
                {active && <Ic.ChevronRight />}
              </button>
            );
          })}
        </nav>

        {/* Sign out */}
        <div
          style={{ padding: "12px 8px 22px", borderTop: "1px solid #ebebeb" }}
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
            <Ic.SignOut /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main
        style={{ flex: 1, padding: "32px 36px", overflow: "auto", minWidth: 0 }}
      >
        {/* Page header */}
        <div style={{ marginBottom: 26 }}>
          <h1
            style={{ fontSize: 26, fontWeight: 900, color: "#111", margin: 0 }}
          >
            Player — Dashboard
          </h1>
          <p style={{ color: "#9ca3af", fontSize: 14, margin: "5px 0 0" }}>
            {loading ? "Loading your team…" : "Welcome to your player portal."}
          </p>
        </div>

        {/* Stat cards — 4 columns matching screenshot */}
        <div
          style={{
            display: "flex",
            gap: 14,
            marginBottom: 26,
            flexWrap: "wrap",
          }}
        >
          <StatCard
            label="Upcoming Fixtures"
            value={loading ? "—" : upcoming.length}
            sub={`${fixtures.length} total`}
            icon={<Ic.Calendar />}
          />
          <StatCard
            label="Tournaments"
            value={loading ? "—" : tournaments.length}
            sub="fixture matches"
            icon={<Ic.Trophy />}
          />
          <StatCard
            label="Friendly Matches"
            value={loading ? "—" : friendly.length}
            sub="friendly fixtures"
            icon={<Ic.Shield />}
          />
          <StatCard
            label="Squad Size"
            value={loading ? "—" : squad.length}
            icon={<Ic.People />}
          />
        </div>

        {/* Tab bar — pill style matching screenshot */}
        <div
          style={{
            display: "flex",
            background: "#ebebeb",
            borderRadius: 14,
            padding: 4,
            width: "fit-content",
            gap: 2,
            marginBottom: 22,
          }}
        >
          {TABS.map(({ key, label }) => {
            const a = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setActiveTab(key);
                  setActivePage("Dashboard");
                }}
                style={{
                  padding: "9px 24px",
                  borderRadius: 11,
                  border: "none",
                  background: a ? "#fff" : "transparent",
                  color: a ? "#111" : "#6b7280",
                  fontWeight: a ? 700 : 500,
                  fontSize: 13,
                  cursor: "pointer",
                  boxShadow: a ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                  transition: "all .15s",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Content panel */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: "1px solid #ebebeb",
            padding: "24px 28px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            minHeight: 340,
          }}
        >
          {loading ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  border: `4px solid ${G[100]}`,
                  borderTopColor: G[500],
                  borderRadius: "50%",
                  margin: "0 auto",
                  animation: "spin .8s linear infinite",
                }}
              />
              <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 14 }}>
                Loading your data…
              </p>
            </div>
          ) : (
            <>
              {activeTab === "Fixtures" && <FixturesTab fixtures={fixtures} />}
              {activeTab === "Roster" && (
                <RosterTab squad={squad} myId={me?._id} />
              )}
              {activeTab === "Tournaments" && (
                <TournamentsTab tournaments={tournaments} />
              )}
              {activeTab === "Formation" && (
                <FormationTab squad={squad} formation={formation} />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
