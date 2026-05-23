import { useState, useEffect } from "react";
import { API } from "./config";
import { AMBER } from "./constants";
import cn from "classnames";
import PlayerCard from "./components/PlayerCard";

function posGroups(position) {
  if (!position) return "All";

  const pos = position.toLowerCase();

  if (pos === "goalkeeper" || pos === "gk") return "GK";
  if (
    [
      "centre-back",
      "left-back",
      "right-back",
      "center-back",
      "cb",
      "lb",
      "rb",
    ].includes(pos)
  )
    return "DEF";
  if (
    [
      "defensive midfielder",
      "central midfielder",
      "attacking midfielder",
      "dm",
      "cm",
      "am",
    ].includes(pos)
  )
    return "MID";
  if (["striker", "forward", "st", "cf", "fw"].includes(pos)) return "FWD";

  return "All";
}

// ── Players Page ──────────────────────────────────────────────────────────────
function PlayersPage() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/players`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") ?? ""}`,
          },
        });
        if (!res.ok) throw new Error("Failed to load players");
        const data = await res.json();
        // Normalise — handle { players: [...] } or flat array
        setPlayers(
          Array.isArray(data) ? data : (data.players ?? data.data ?? []),
        );
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filters = ["All", "GK", "DEF", "MID", "FWD"];

  const filtered = players.filter((p) => {
    const q = search.toLowerCase();
    const name = (p.name || p.email || "").toLowerCase();
    const pos = (p.position || p.playerProfile?.position || "").toLowerCase();
    const team = (p.team?.name || p.teamName || "").toLowerCase();
    const matchQ = name.includes(q) || pos.includes(q) || team.includes(q);
    const matchF =
      filter === "All" ||
      posGroups(p.position ?? p.playerProfile?.position) === filter;
    return matchQ && matchF;
  });

  // Group by team
  const byTeam = filtered.reduce((acc, p) => {
    const t = p.team?.name || p.teamName || "Unassigned";
    (acc[t] = acc[t] || []).push(p);
    return acc;
  }, {});

  return (
    <div className="py-8">
      {/* Search + filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-56">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#333"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or position..."
            className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-xl text-sm outline-none bg-gray-50 focus:bg-white focus:border-yellow-400 transition-colors text-gray-800"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold border transition-all cursor-pointer",
                f === filter
                  ? "text-white border-transparent"
                  : "bg-white text-gray-500 border-gray-200 hover:border-yellow-300",
              )}
              style={
                f === filter ? { background: AMBER, borderColor: AMBER } : {}
              }
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex justify-center py-20">
          <div
            className="w-8 h-8 border-4 border-gray-200 rounded-full animate-spin"
            style={{ borderTopColor: AMBER }}
          />
        </div>
      )}

      {error && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">Could not load players: {error}</p>
        </div>
      )}

      {!loading && !error && Object.keys(byTeam).length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ccc"
              strokeWidth="1.5"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <p className="font-bold text-gray-700 text-lg">No players found</p>
          <p className="text-gray-400 text-sm mt-1">
            No verified players have been added yet.
          </p>
        </div>
      )}

      {!loading &&
        Object.entries(byTeam).map(([team, teamPlayers]) => (
          <div key={team} className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "#FEF3C7" }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={AMBER}
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-bold text-gray-900 text-base">{team}</span>
              <span className="text-xs text-gray-400">
                {teamPlayers.length} player{teamPlayers.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {teamPlayers.map((p, i) => (
                <PlayerCard key={p._id || i} player={p} />
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}

export default PlayersPage;
