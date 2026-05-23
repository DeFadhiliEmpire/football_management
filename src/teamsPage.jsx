import { useState, useEffect } from "react";
import { API } from "./config";
import { AMBER } from "./constants";

function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/superadmin/teams?status=verified`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") ?? ""}`,
          },
        });
        const data = await res.json();
        setTeams(Array.isArray(data) ? data : (data.teams ?? []));
      } catch {
        setTeams([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = teams.filter((t) => {
    const q = search.toLowerCase();
    return (
      (t.name || "").toLowerCase().includes(q) ||
      (t.location || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "#FEF3C7" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke={AMBER}
              strokeWidth="2"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900">Teams</h2>
        </div>
        <p className="text-gray-400 text-sm">
          Explore all approved football clubs on the platform
        </p>
      </div>

      <div className="bg-gray-50 rounded-2xl p-4 mb-8">
        <div className="relative max-w-md">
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
            placeholder="Search by team name or location..."
            className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-xl text-sm outline-none bg-white focus:border-yellow-400 transition-colors text-gray-800"
          />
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

      {!loading && filtered.length === 0 && (
        <div className="text-center py-24 bg-gray-50 rounded-2xl">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-5">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bbb"
              strokeWidth="1.5"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <p className="font-bold text-gray-700 text-lg">No teams found</p>
          <p className="text-gray-400 text-sm mt-1">
            No approved teams have been added yet.
          </p>
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((team, i) => {
            const wins = team.wins || 0,
              draws = team.draws || 0,
              losses = team.losses || 0;
            const total = wins + draws + losses;
            const pct = total ? Math.round((wins / total) * 100) : 0;
            return (
              <div
                key={team._id || i}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default"
              >
                <div className="flex items-center gap-4 mb-5">
                  {team.logoUrl ? (
                    <img
                      src={`${API}${team.logoUrl}`}
                      alt={team.name}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                  ) : (
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: "#FEF3C7" }}
                    >
                      🛡️
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-base truncate">
                      {team.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#aaa"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {team.location || "—"}
                      {team.founded ? ` · Est. ${team.founded}` : ""}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                    ✓ Verified
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    ["W", wins, "#22c55e"],
                    ["D", draws, "#94a3b8"],
                    ["L", losses, "#ef4444"],
                  ].map(([l, v, c]) => (
                    <div
                      key={l}
                      className="text-center bg-gray-50 rounded-xl py-2"
                    >
                      <p className="text-lg font-black" style={{ color: c }}>
                        {v}
                      </p>
                      <p className="text-[10px] text-gray-400 font-semibold">
                        {l}
                      </p>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Win rate</span>
                    <span className="font-bold text-gray-700">{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: AMBER }}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-300 mt-3">
                  {team.players?.length ?? 0} players registered
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TeamsPage;
