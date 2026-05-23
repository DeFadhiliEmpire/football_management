import { useState } from "react";
import PlayerApplicationForm from "./playerApplication";
import TeamApplicationForm from "./teamApplication";
import cn from "classnames";

function ApplyPage() {
  const [tab, setTab] = useState("player");
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-2xl font-black text-gray-900 mb-1">
        Join FootballHub
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Submit your application to join the platform as a player or register
        your team.
      </p>

      {/* Tab switcher */}
      <div className="flex gap-2 mb-8 bg-gray-100 p-1.5 rounded-2xl w-fit">
        {[
          ["player", "⚽ Player Application"],
          ["team", "🛡️ Team Application"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-bold border-0 cursor-pointer transition-all",
              tab === key
                ? "bg-white text-gray-900 shadow-sm"
                : "bg-transparent text-gray-400 hover:text-gray-600",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        {tab === "player" ? <PlayerApplicationForm /> : <TeamApplicationForm />}
      </div>
    </div>
  );
}

export default ApplyPage;
