import { useState, useEffect } from "react";

// ── API base ──────────────────────────────────────────────────────────────────
const API = import.meta?.env?.VITE_API_URL || "http://localhost:3000";

function authHeaders() {
  const t = localStorage.getItem("fh_token");
  return t ? { Authorization: `Bearer ${t}` } : {};
}

async function apiFetch(path) {
  const res = await fetch(`${API}${path}`, { headers: authHeaders() });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// ── Colours ───────────────────────────────────────────────────────────────────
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
  900: "#713f12",
};

// ── Tiny helpers ──────────────────────────────────────────────────────────────

function Avatar({ name = "", size = 36 }) {
  const letters = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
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
        fontSize: size * 0.35,
        flexShrink: 0,
      }}
    >
      {letters || "?"}
    </div>
  );
}

// ── Icons (inline SVG) ────────────────────────────────────────────────────────
const Icon = {
  Dashboard: () => (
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
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  Teams: () => (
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Players: () => (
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Verify: () => (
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
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  SignOut: () => (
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
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  Alert: () => (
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
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Check: () => (
    <svg
      width="16"
      height="16"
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
      width="16"
      height="16"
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
  ChevronRight: () => (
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
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  Eye: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Shield: (props) => (
    <svg
      width={props.size || 18}
      height={props.size || 18}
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
};

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "20px 22px",
        border: "1.5px solid #f3f4f6",
        boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        gap: 16,
        flex: 1,
        minWidth: 0,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          flexShrink: 0,
          background: accent + "18",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: accent,
        }}
      >
        {icon}
      </div>
      <div>
        <p
          style={{ fontSize: 13, color: "#9ca3af", margin: 0, fontWeight: 500 }}
        >
          {label}
        </p>
        <p
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: "#111",
            margin: "2px 0 0",
            lineHeight: 1,
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
function Badge({ status }) {
  const map = {
    pending: { bg: "#fef9c3", color: Y[700], label: "Pending" },
    verified: { bg: "#dcfce7", color: "#15803d", label: "Verified" },
    rejected: { bg: "#fee2e2", color: "#dc2626", label: "Rejected" },
    active: { bg: "#dcfce7", color: "#15803d", label: "Active" },
  };
  const s = map[status] || map.pending;
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 20,
        textTransform: "capitalize",
      }}
    >
      {s.label}
    </span>
  );
}

// ── Confirm modal ─────────────────────────────────────────────────────────────
function ConfirmModal({ open, onConfirm, onCancel, action, name }) {
  if (!open) return null;
  const isAccept = action === "verify";
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          padding: 32,
          maxWidth: 380,
          width: "90%",
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            marginBottom: 16,
            background: isAccept ? Y[100] : "#fee2e2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isAccept ? Y[700] : "#dc2626",
          }}
        >
          {isAccept ? <Icon.Check /> : <Icon.X />}
        </div>
        <h3
          style={{
            fontWeight: 800,
            fontSize: 17,
            color: "#111",
            margin: "0 0 8px",
          }}
        >
          {isAccept ? "Verify Application" : "Reject Application"}
        </h3>
        <p
          style={{
            color: "#6b7280",
            fontSize: 14,
            margin: "0 0 24px",
            lineHeight: 1.6,
          }}
        >
          Are you sure you want to{" "}
          <strong>{isAccept ? "verify" : "reject"}</strong> the application for{" "}
          <strong>{name}</strong>?
          {isAccept && " Login credentials will be emailed to the manager."}
        </p>
        {isAccept && (
          <div style={{ marginBottom: 20 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                display: "block",
                marginBottom: 6,
              }}
            >
              Captain Email *
            </label>
            <input
              id="captain-email-input"
              type="email"
              placeholder="captain@team.com"
              style={{
                width: "100%",
                height: 40,
                border: "1.5px solid #e5e7eb",
                borderRadius: 10,
                padding: "0 12px",
                fontSize: 13,
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>
        )}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1,
              height: 40,
              borderRadius: 10,
              border: "1.5px solid #e5e7eb",
              background: "#fff",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
              color: "#374151",
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              const email = document.getElementById(
                "captain-email-input",
              )?.value;
              onConfirm(email);
            }}
            style={{
              flex: 1,
              height: 40,
              borderRadius: 10,
              border: "none",
              background: isAccept ? Y[500] : "#ef4444",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {isAccept ? "Verify" : "Reject"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Verification Queue tab ────────────────────────────────────────────────────
function VerificationQueue({ teams, onAction }) {
  const pending = teams.filter((t) => t.status === "pending");

  if (pending.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "60px 24px" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: Y[100],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            color: Y[600],
          }}
        >
          <Icon.Shield size={28} />
        </div>
        <p
          style={{ fontWeight: 700, color: "#374151", fontSize: 15, margin: 0 }}
        >
          All caught up!
        </p>
        <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 6 }}>
          No pending team applications at the moment.
        </p>
      </div>
    );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {pending.map((team) => (
        <div
          key={team._id}
          style={{
            background: "#fff",
            borderRadius: 14,
            border: "1.5px solid #f3f4f6",
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          {/* Logo or avatar */}
          {team.logoUrl ? (
            <img
              src={`${API}${team.logoUrl}`}
              alt={team.name}
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
          ) : (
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
                fontWeight: 800,
                fontSize: 16,
                flexShrink: 0,
              }}
            >
              {team.name?.[0] || "?"}
            </div>
          )}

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
              {team.name}
            </p>
            <p style={{ color: "#9ca3af", fontSize: 12, margin: "2px 0 0" }}>
              {team.location || "—"} · Manager: {team.manager?.email || "—"}
            </p>
          </div>

          <Badge status="pending" />

          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => onAction(team, "verify")}
              style={{
                height: 34,
                padding: "0 14px",
                borderRadius: 8,
                border: "none",
                background: Y[500],
                color: "#fff",
                fontWeight: 700,
                fontSize: 12,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Icon.Check /> Verify
            </button>
            <button
              onClick={() => onAction(team, "reject")}
              style={{
                height: 34,
                padding: "0 14px",
                borderRadius: 8,
                border: "1.5px solid #fca5a5",
                background: "#fff",
                color: "#dc2626",
                fontWeight: 700,
                fontSize: 12,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Icon.X /> Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── All Teams tab ─────────────────────────────────────────────────────────────
function AllTeams({ teams }) {
  const [search, setSearch] = useState("");
  const filtered = teams.filter(
    (t) =>
      (t.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (t.location || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search teams..."
        style={{
          width: "100%",
          height: 40,
          border: "1.5px solid #e5e7eb",
          borderRadius: 10,
          padding: "0 14px",
          fontSize: 13,
          outline: "none",
          marginBottom: 16,
          boxSizing: "border-box",
          background: "#fafafa",
        }}
      />

      {filtered.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "#9ca3af",
            padding: "40px 0",
            fontSize: 14,
          }}
        >
          No teams found.
        </p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1.5px solid #f3f4f6" }}>
              {["Team", "Location", "Manager", "Players", "Status"].map((h) => (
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
            {filtered.map((team) => (
              <tr
                key={team._id}
                style={{ borderBottom: "1px solid #f9fafb" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = Y[50])}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={{ padding: "12px 12px" }}>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: Y[100],
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 12,
                        color: Y[700],
                        flexShrink: 0,
                      }}
                    >
                      {team.name?.[0] || "?"}
                    </div>
                    <span
                      style={{ fontWeight: 600, fontSize: 13, color: "#111" }}
                    >
                      {team.name}
                    </span>
                  </div>
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {team.location || "—"}
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {team.manager?.email || "—"}
                </td>
                <td style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}>
                  {team.players?.length ?? 0}
                </td>
                <td style={{ padding: "12px" }}>
                  <Badge status={team.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ── All Players tab ───────────────────────────────────────────────────────────
function AllPlayers({ players }) {
  const [search, setSearch] = useState("");
  const filtered = players.filter(
    (p) =>
      (p.name || p.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.position || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.team?.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search players..."
        style={{
          width: "100%",
          height: 40,
          border: "1.5px solid #e5e7eb",
          borderRadius: 10,
          padding: "0 14px",
          fontSize: 13,
          outline: "none",
          marginBottom: 16,
          boxSizing: "border-box",
          background: "#fafafa",
        }}
      />

      {filtered.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "#9ca3af",
            padding: "40px 0",
            fontSize: 14,
          }}
        >
          No players found.
        </p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1.5px solid #f3f4f6" }}>
              {["Player", "Position", "Team", "Age", "Status"].map((h) => (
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
            {filtered.map((player, i) => {
              const name =
                player.name || player.email?.split("@")[0] || "Unknown";
              return (
                <tr
                  key={player._id || i}
                  style={{ borderBottom: "1px solid #f9fafb" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = Y[50])
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <td style={{ padding: "12px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <Avatar name={name} size={32} />
                      <div>
                        <p
                          style={{
                            fontWeight: 600,
                            fontSize: 13,
                            color: "#111",
                            margin: 0,
                          }}
                        >
                          {name}
                        </p>
                        <p
                          style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}
                        >
                          {player.email || ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td
                    style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}
                  >
                    {player.position || "—"}
                  </td>
                  <td
                    style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}
                  >
                    {player.team?.name || "—"}
                  </td>
                  <td
                    style={{ padding: "12px", fontSize: 13, color: "#6b7280" }}
                  >
                    {player.age || "—"}
                  </td>
                  <td style={{ padding: "12px" }}>
                    <Badge
                      status={player.isVerified ? "verified" : "pending"}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ── Player Applications tab ───────────────────────────────────────────────────
function PlayerApplications({ applications, onReviewPlayer }) {
  const pending = applications.filter((a) => a.status === "pending");

  if (pending.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "60px 24px" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: Y[100],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            color: Y[600],
          }}
        >
          <Icon.Players />
        </div>
        <p
          style={{ fontWeight: 700, color: "#374151", fontSize: 15, margin: 0 }}
        >
          No pending applications
        </p>
        <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 6 }}>
          Player applications will appear here.
        </p>
      </div>
    );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {pending.map((app) => {
        const name = app.email?.split("@")[0] || "Applicant";
        return (
          <div
            key={app._id}
            style={{
              background: "#fff",
              borderRadius: 14,
              border: "1.5px solid #f3f4f6",
              padding: "16px 20px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Avatar name={name} size={42} />
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontWeight: 700,
                    color: "#111",
                    fontSize: 14,
                    margin: 0,
                  }}
                >
                  {app.email}
                </p>
                <p
                  style={{ color: "#9ca3af", fontSize: 12, margin: "3px 0 0" }}
                >
                  {app.position} · Age {app.age} · {app.height}cm · {app.weight}
                  kg · Prev: {app.previousTeam}
                </p>
              </div>
              <Badge status="pending" />
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => onReviewPlayer(app, "accepted")}
                  style={{
                    height: 34,
                    padding: "0 14px",
                    borderRadius: 8,
                    border: "none",
                    background: Y[500],
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Icon.Check /> Accept
                </button>
                <button
                  onClick={() => onReviewPlayer(app, "rejected")}
                  style={{
                    height: 34,
                    padding: "0 14px",
                    borderRadius: 8,
                    border: "1.5px solid #fca5a5",
                    background: "#fff",
                    color: "#dc2626",
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Icon.X /> Reject
                </button>
              </div>
            </div>
            {app.playingStyle && (
              <p
                style={{
                  fontSize: 12,
                  color: "#6b7280",
                  marginTop: 10,
                  padding: "8px 12px",
                  background: "#f9fafb",
                  borderRadius: 8,
                  margin: "10px 0 0",
                }}
              >
                "{app.playingStyle}"
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeTab, setActiveTab] = useState("Verification Queue");

  const [stats, setStats] = useState({
    totalTeams: 0,
    verifiedTeams: 0,
    totalPlayers: 0,
    pendingApps: 0,
  });
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modal, setModal] = useState({ open: false, team: null, action: null });
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Load all data
  useEffect(() => {
    async function load() {
      try {
        const [teamsData, playersData, appsData, dashData] =
          await Promise.allSettled([
            apiFetch("/superadmin/teams"),
            apiFetch("/players"),
            apiFetch("/applications?status=pending"),
            apiFetch("/superadmin/dashboard"),
          ]);

        const t =
          teamsData.status === "fulfilled"
            ? (teamsData.value.teams ?? teamsData.value ?? [])
            : [];
        const p =
          playersData.status === "fulfilled"
            ? (playersData.value.players ?? playersData.value ?? [])
            : [];
        const a =
          appsData.status === "fulfilled"
            ? (appsData.value.applications ?? appsData.value ?? [])
            : [];
        const d = dashData.status === "fulfilled" ? dashData.value : {};

        setTeams(t);
        setPlayers(p);
        setApplications(a);
        setStats({
          totalTeams: d.teams?.total ?? t.length,
          verifiedTeams:
            d.teams?.verified ??
            t.filter((x) => x.status === "verified").length,
          totalPlayers: d.totalUsers ?? p.length,
          pendingApps: a.filter((x) => x.status === "pending").length,
        });
      } catch {
        setLoading(false);
      }
    }
    load();
  }, []);

  function showToast(message, type = "success") {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3500);
  }

  async function handleTeamAction(captainEmail) {
    const { team, action } = modal;
    setModal({ open: false, team: null, action: null });
    try {
      const endpoint =
        action === "verify"
          ? `/superadmin/teams/${team._id}/verify`
          : `/superadmin/teams/${team._id}/reject`;
      const body = action === "verify" ? { captainEmail } : {};
      const res = await fetch(`${API}${endpoint}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error);
      }
      setTeams((prev) =>
        prev.map((t) =>
          t._id === team._id
            ? { ...t, status: action === "verify" ? "verified" : "rejected" }
            : t,
        ),
      );
      showToast(
        `Team "${team.name}" ${action === "verify" ? "verified" : "rejected"} successfully.`,
      );
    } catch (err) {
      showToast(err.message || "Action failed.", "error");
    }
  }

  async function handlePlayerReview(app, decision) {
    try {
      const res = await fetch(`${API}/applications/${app._id}/review`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ decision }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error);
      }
      setApplications((prev) =>
        prev.map((a) => (a._id === app._id ? { ...a, status: decision } : a)),
      );
      showToast(`Application ${decision}.`);
    } catch (err) {
      showToast(err.message || "Action failed.", "error");
    }
  }

  const NAV = [
    { label: "Dashboard", icon: <Icon.Dashboard /> },
    { label: "All Teams", icon: <Icon.Teams /> },
    { label: "All Players", icon: <Icon.Players /> },
    { label: "Verifications", icon: <Icon.Verify /> },
  ];

  const TABS = [
    "Verification Queue",
    "All Teams",
    "All Players",
    "Player Applications",
  ];

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f9fafb",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />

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
        }}
      >
        {/* Brand */}
        <div
          style={{
            padding: "22px 20px 16px",
            borderBottom: "1px solid #f3f4f6",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: Y[500],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon.Shield size={20} />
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
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        {/* Nav label */}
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
          Admin Dashboard
        </p>

        {/* Nav items */}
        <nav style={{ padding: "0 10px", flex: 1 }}>
          {NAV.map(({ label, icon }) => {
            const active = activePage === label;
            return (
              <button
                key={label}
                onClick={() => setActivePage(label)}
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
                  transition: "all 0.15s",
                }}
              >
                {icon}
                <span style={{ flex: 1 }}>{label}</span>
                {active && <Icon.ChevronRight />}
              </button>
            );
          })}
        </nav>

        {/* Sign out */}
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
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <Icon.SignOut /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ flex: 1, padding: "32px 36px", overflow: "auto" }}>
        {/* Page title */}
        <div style={{ marginBottom: 28 }}>
          <h1
            style={{ fontSize: 24, fontWeight: 900, color: "#111", margin: 0 }}
          >
            Admin Dashboard
          </h1>
          <p style={{ color: "#9ca3af", fontSize: 14, margin: "4px 0 0" }}>
            Manage teams, players, and platform integrity
          </p>
        </div>

        {/* ── Stat cards ── */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginBottom: 28,
            flexWrap: "wrap",
          }}
        >
          <StatCard
            label="Total Teams"
            value={loading ? "0" : stats.totalTeams}
            icon={<Icon.Teams />}
            accent={Y[500]}
          />
          <StatCard
            label="Verified Teams"
            value={loading ? "0" : stats.verifiedTeams}
            icon={<Icon.Shield size={22} />}
            accent="#22c55e"
          />
          <StatCard
            label="Total Players"
            value={loading ? "0" : stats.totalPlayers}
            icon={<Icon.Players />}
            accent="#f97316"
          />
          <StatCard
            label="Pending Applications"
            value={loading ? "0" : stats.pendingApps}
            icon={<Icon.Alert />}
            accent="#ef4444"
          />
        </div>

        {/* ── Tab bar ── */}
        <div
          style={{
            display: "inline-flex",
            background: "#f3f4f6",
            borderRadius: 12,
            padding: 4,
            gap: 2,
            marginBottom: 20,
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 9,
                  border: "none",
                  background: active ? "#fff" : "transparent",
                  color: active ? "#111" : "#9ca3af",
                  fontWeight: active ? 700 : 500,
                  fontSize: 13,
                  cursor: "pointer",
                  boxShadow: active ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.15s",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* ── Tab content ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: "1.5px solid #f3f4f6",
            padding: "20px 24px",
            boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
          }}
        >
          {/* Section header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 20,
            }}
          >
            {activeTab === "Verification Queue" && (
              <>
                <span style={{ color: "#f59e0b" }}>
                  <Icon.Alert />
                </span>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#111",
                    margin: 0,
                  }}
                >
                  Pending Team Applications
                </h2>
              </>
            )}
            {activeTab === "All Teams" && (
              <>
                <span style={{ color: Y[600] }}>
                  <Icon.Teams />
                </span>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#111",
                    margin: 0,
                  }}
                >
                  All Teams
                </h2>
              </>
            )}
            {activeTab === "All Players" && (
              <>
                <span style={{ color: Y[600] }}>
                  <Icon.Players />
                </span>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#111",
                    margin: 0,
                  }}
                >
                  All Players
                </h2>
              </>
            )}
            {activeTab === "Player Applications" && (
              <>
                <span style={{ color: "#f59e0b" }}>
                  <Icon.Alert />
                </span>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#111",
                    margin: 0,
                  }}
                >
                  Pending Player Applications
                </h2>
              </>
            )}
          </div>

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
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : (
            <>
              {activeTab === "Verification Queue" && (
                <VerificationQueue
                  teams={teams}
                  onAction={(t, a) =>
                    setModal({ open: true, team: t, action: a })
                  }
                />
              )}
              {activeTab === "All Teams" && <AllTeams teams={teams} />}
              {activeTab === "All Players" && <AllPlayers players={players} />}
              {activeTab === "Player Applications" && (
                <PlayerApplications
                  applications={applications}
                  onReviewPlayer={handlePlayerReview}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* ── Confirm modal ── */}
      <ConfirmModal
        open={modal.open}
        action={modal.action}
        name={modal.team?.name}
        onCancel={() => setModal({ open: false, team: null, action: null })}
        onConfirm={handleTeamAction}
      />

      {/* ── Toast ── */}
      {toast.show && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 1000,
            background: toast.type === "error" ? "#fef2f2" : Y[50],
            border: `1.5px solid ${toast.type === "error" ? "#fca5a5" : Y[300]}`,
            borderRadius: 12,
            padding: "12px 18px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            color: toast.type === "error" ? "#dc2626" : Y[800],
            fontWeight: 600,
            fontSize: 13,
            maxWidth: 320,
            animation: "slideUp 0.3s ease",
          }}
        >
          {toast.message}
        </div>
      )}
      <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}
