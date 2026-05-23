import { useState } from "react";
import { API } from "../config";
import { AMBER } from "../constants";
import { posGroup, initials } from "./playerUtils";
import cn from "classnames";
import StatBar from "./StatBar";

function PlayerCard({ player }) {
  const [flipped, setFlipped] = useState(false);
  const pos = posGroup(player.position);
  const posColors = {
    GK: "bg-yellow-100 text-yellow-800",
    DEF: "bg-blue-100 text-blue-800",
    MID: "bg-green-100 text-green-800",
    FWD: "bg-red-100 text-red-800",
  };

  // Flatten player data — handle both nested and flat structures from DB
  const name = player.name || player.email?.split("@")[0] || "Unknown";
  const team = player.team?.name || player.teamName || "—";
  const rating = player.rating ?? player.overallRating ?? 75;
  const age = player.age ?? player.playerProfile?.age ?? "—";
  const height = player.height ?? player.playerProfile?.height ?? "—";
  const weight = player.weight ?? player.playerProfile?.weight ?? "—";
  // Remove this duplicate position variable since you already have const pos above
  // const position = player.position ?? player.playerProfile?.position ?? "MID";
  const verified = player.isVerified ?? player.verified ?? false;
  const photoUrl = player._id
    ? `${API}/applications/${player.applicationId}/photos/${player.photoId}`
    : null;

  const STAT_BARS = [
    { key: "pace", label: "Pace", color: "#f87171" },
    { key: "shooting", label: "Shooting", color: "#fb923c" },
    { key: "passing", label: "Passing", color: "#fbbf24" },
    { key: "dribbling", label: "Dribbling", color: "#facc15" },
    { key: "defending", label: "Defending", color: "#a3e635" },
    { key: "physicality", label: "Physicality", color: "#4ade80" },
  ];

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      className="cursor-pointer h-52"
      style={{ perspective: 900 }}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex gap-3 items-start">
            {/* Avatar */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden"
              style={{ background: "#FEF3C7", color: AMBER }}
            >
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={name}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              ) : (
                initials(name)
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">{name}</p>
              <p className="text-xs text-gray-400 truncate mt-0.5">{team}</p>
              {verified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-50 rounded-full px-2 py-0.5 mt-1">
                  <svg width="8" height="8" viewBox="0 0 10 10">
                    <path
                      d="M1.5 5l2.5 2.5 4.5-5"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  Verified
                </span>
              )}
            </div>
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-xl font-black"
              style={{ background: AMBER }}
            >
              {rating}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {[
              [pos, posColors[pos] || "bg-gray-100 text-gray-700"],
              ["Age " + age, "bg-gray-50 text-gray-600"],
              [
                height + (typeof height === "number" ? "cm" : ""),
                "bg-gray-50 text-gray-600",
              ],
              [
                weight + (typeof weight === "number" ? "kg" : ""),
                "bg-gray-50 text-gray-600",
              ],
            ].map(([label, cls], i) => (
              <span
                key={i}
                className={cn(
                  "text-[10px] font-semibold px-2 py-1 rounded-lg",
                  cls,
                )}
              >
                {label}
              </span>
            ))}
          </div>
          <p className="text-[10px] text-gray-300 text-right mt-3">
            Tap for stats →
          </p>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="font-bold text-gray-900 text-sm mb-3 truncate">
            {name} — Stats
          </p>
          {STAT_BARS.map((s) => (
            <StatBar
              key={s.key}
              label={s.label}
              value={player[s.key] ?? player.stats?.[s.key] ?? null}
              color={s.color}
            />
          ))}
          <p className="text-[10px] text-gray-300 text-right mt-2">
            Tap to flip back
          </p>
        </div>
      </div>
    </div>
  );
}

export default PlayerCard;
