import { useState, useEffect, useRef } from "react";
import { API } from "./config";
import Logo from "./components/Logo.png";
import { AMBER } from "./constants";
import cn from "classnames";
import PlayersPage from "./playerpage";
import TeamsPage from "./teamsPage";
import TeamApplicationForm from "./teamApplication";
import PlayerApplicationForm from "./playerApplication";
import PlayerCard from "./components/PlayerCard";
import Stadium from "./components/hero-stadium.jpg";
import { useNavigate } from "react-router-dom";

function Header({ activePage, setPage }) {
  const tabs = ["Players", "Teams"];
  const onNav = useNavigate();

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
        <div className="flex items-center">
          <img
            src={Logo}
            alt="FootballHub Logo"
            onClick={() => setPage("Home")}
            className="cursor-pointer h-8 w-auto"
          />
          <span className="ml-2 text-xs font-bold">
            <span className="text-black text-xl">Football</span>
            <span className="text-xl">Hub</span>
          </span>
        </div>
        <nav className="flex gap-1 mx-auto">
          {tabs.map((tab) => {
            const active = activePage === tab;
            return (
              <button
                key={tab}
                onClick={() => setPage(tab)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border-0 cursor-pointer",
                  active
                    ? "text-yellow-700 bg-yellow-50"
                    : "text-gray-500 bg-transparent hover:text-gray-800 hover:bg-gray-50",
                )}
                style={active ? { color: AMBER, background: "#FEF9EC" } : {}}
              >
                {tab}
              </button>
            );
          })}
        </nav>
        <button
          onClick={() => onNav("signup")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-bold border-0 cursor-pointer transition-opacity hover:opacity-85"
          style={{ background: AMBER }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          Sign Up
        </button>
      </div>
    </header>
  );
}

function HomePage({ onNav }) {
  const [stats, setStats] = useState({ players: 0, teams: 0, votes: 0 });
  const [featured, setFeatured] = useState([]);
  const [statsLoaded, setStatsLoaded] = useState(false);
  const statsRef = useRef();

  useEffect(() => {
    // Fetch stats from dashboard
    fetch(`${API}/superadmin/dashboard`)
      .then((r) => r.json())
      .then((d) =>
        setStats({
          players: d.totalUsers ?? 0,
          teams: d.teams?.verified ?? 0,
          votes: d.activeVotes ?? 0,
        }),
      )
      .catch(() => {});
    // Fetch top verified players
    fetch(`${API}/players?verified=true&limit=3`)
      .then((r) => r.json())
      .then((d) =>
        setFeatured((Array.isArray(d) ? d : (d.players ?? [])).slice(0, 3)),
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsLoaded(true);
      },
      { threshold: 0.2 },
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div>
      {/* Hero with stadium image */}
      <div className="relative -mx-6 h-screen flex items-center justify-center overflow-hidden mb-16">
        <img
          src={Stadium}
          alt="Stadium"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative text-center px-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 border border-yellow-500/40 rounded-full px-4 py-1.5">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill={AMBER}
              stroke={AMBER}
              strokeWidth="1"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-yellow-600 text-xs font-bold tracking-widest uppercase">
              The Ultimate Football Platform
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-5">
            <span className="text-black">Manage Your</span>
            <br />
            <span style={{ color: AMBER }}>Football Team</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            A complete platform for football teams — player verification,
            captain elections, performance ratings, and real-time analytics all
            in one place.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => onNav("Apply")}
              className="flex items-center gap-2 px-6 py-2 rounded-xl text-white font-bold text-base border-0 cursor-pointer hover:scale-105 transition-transform"
              style={{ background: AMBER }}
            >
              Get Started
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={() => onNav("Players")}
              className="px-6 py-2 rounded-xl font-bold text-base cursor-pointer hover:bg-white/10 transition-colors "
              style={{
                color: "#fff",
                background: "#121111",
              }}
            >
              Browse Players
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div ref={statsRef} className="grid grid-cols-3 gap-5 mb-16">
        {[
          {
            icon: (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke={AMBER}
                strokeWidth="1.8"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            ),
            label: "TOTAL PLAYERS",
            value: stats.players,
            color: AMBER,
            bg: "#FEF3C7",
          },
          {
            icon: (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="1.8"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            ),
            label: "ACTIVE TEAMS",
            value: stats.teams,
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            icon: (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke={AMBER}
                strokeWidth="1.8"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            ),
            label: "ACTIVE VOTES",
            value: stats.votes,
            color: AMBER,
            bg: "#FEF3C7",
          },
        ].map((s, i) => (
          <div
            key={i}
            className="bg-gray-200 rounded-2xl  py-5 mx-5 flex flex-col items-center text-center border border-gray-100 transition-all duration-500"
            style={{
              opacity: statsLoaded ? 1 : 0,
              transform: statsLoaded ? "translateY(0)" : "translateY(24px)",
              transitionDelay: `${i * 120}ms`,
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
              style={{ background: s.bg }}
            >
              {s.icon}
            </div>
            <p className="text-4xl font-black mb-1" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="text-xs font-bold text-gray-400 tracking-widest">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Featured Players */}
      <div className="mb-16">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900">
              Featured Players
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Top verified athletes on the platform
            </p>
          </div>
          <button
            onClick={() => onNav("Players")}
            className="text-sm font-bold bg-transparent border-0 cursor-pointer"
            style={{ color: AMBER }}
          >
            View all →
          </button>
        </div>
        {featured.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 py-16 text-center">
            <div className="text-5xl mb-4 opacity-30">⚽</div>
            <p className="font-bold text-gray-600 text-base mb-4">
              No featured players yet
            </p>
            <button
              onClick={() => onNav("Apply")}
              className="px-6 py-2.5 rounded-xl font-bold text-sm border-2 cursor-pointer"
              style={{
                borderColor: AMBER,
                color: AMBER,
                background: "transparent",
              }}
            >
              Be the first to join
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((p, i) => (
              <PlayerCard key={p._id || i} player={p} />
            ))}
          </div>
        )}
        {featured.length > 0 && (
          <div className="text-center mt-6">
            <button
              onClick={() => onNav("Apply")}
              className="px-8 py-3 rounded-full font-bold text-sm border-2 cursor-pointer hover:opacity-80 transition-opacity"
              style={{
                borderColor: AMBER,
                color: AMBER,
                background: "transparent",
              }}
            >
              Join as a Player
            </button>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="w-full bg-gray-50  py-14 px-8 mb-0 ">
        <h2 className="text-3xl font-black text-gray-900 text-center mb-10">
          Built for the Beautiful Game
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={AMBER}
                  strokeWidth="1.8"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ),
              title: "Player Verification",
              desc: "Official identity verification flow ensures every player on the platform is who they say they are.",
            },
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={AMBER}
                  strokeWidth="1.8"
                >
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              ),
              title: "Democratic Voting",
              desc: "Transparent captain elections and MVP voting with real-time results and immutable on-chain records.",
            },
            {
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={AMBER}
                  strokeWidth="1.8"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ),
              title: "Performance Ratings",
              desc: "Detailed skill ratings across pace, passing, shooting, defense, and dribbling — tracked over time.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-yellow-200 hover:shadow-sm transition-all cursor-default"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "#FEF3C7" }}
              >
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-3">
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer({ onNav }) {
  return (
    <footer className="bg-white border-t border-gray-100 mt-20 py-8 px-6">
      <div className="bg-white rounded-3xl py-14 px-8 mb-0 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Column 1: About FootballHub */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-amber-600">
              FootballHub
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your all‑in‑one football platform — manage teams, track players,
              and analyze performance with real‑time stats.
            </p>
          </div>

          {/* Column 2: Teams & Players */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Teams</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Premier League</li>
              <li>Champions League</li>
              <li>National Teams</li>
              <li>Grassroots Clubs</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3 text-gray-800">
              Players
            </h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Top Scorers</li>
              <li>Rising Stars</li>
              <li>Verified Profiles</li>
              <li>Captain Elections</li>
            </ul>
          </div>

          {/* Column 3: Stats & More */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Statistics
            </h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Match Analytics</li>
              <li>Performance Ratings</li>
              <li>Team Rankings</li>
              <li>Live Updates</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6 mb-3 text-gray-800">
              Community
            </h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Fan Forums</li>
              <li>Fantasy League</li>
              <li>Events & Tournaments</li>
              <li>Contact Support</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={Logo}
            alt="FootballHub Logo"
            onClick={() => onNav("Home")}
            className="cursor-pointer h-8 w-auto"
          />
          <span className="ml-2 text-xs font-bold">
            <span className="text-black">Football</span>
            <span className="text-orange-500">Hub</span>
          </span>
        </div>

        <p className="text-gray-300 text-xs">
          © 2025 FootballHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Add this before FootballHub component
function ApplyPage({ onNav }) {
  return (
    <div className="py-12">
      <h1 className="text-3xl font-black text-center mb-8">Apply to Join</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">Join as a Player</h2>
          <p className="text-gray-600 mb-6">
            Get verified and showcase your skills
          </p>
          <button
            onClick={() => onNav("PlayerApplication")}
            className="w-full py-3 rounded-full font-bold text-white"
            style={{ background: AMBER }}
          >
            Player Application →
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">Register a Team</h2>
          <p className="text-gray-600 mb-6">
            Create your team and start recruiting
          </p>
          <button
            onClick={() => onNav("TeamApplication")}
            className="w-full py-3 rounded-full font-bold text-white"
            style={{ background: AMBER }}
          >
            Team Application →
          </button>
        </div>
      </div>
    </div>
  );
}
// ── App Shell ─────────────────────────────────────────────────────────────────
export default function FootballHub() {
  const [page, setPage] = useState("Home");
  const pages = {
    Home: <HomePage onNav={setPage} />,
    Players: <PlayersPage />,
    Teams: <TeamsPage />,
    Apply: <ApplyPage onNav={setPage} />,
    PlayerApplication: <PlayerApplicationForm />,
    TeamApplication: <TeamApplicationForm />,
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <style>{`* { font-family: 'Outfit', sans-serif; } body { margin: 0; }`}</style>
      <Header activePage={page} setPage={setPage} />
      <main className="max-w-7xl mx-auto px-6">
        {pages[page] ?? pages["Home"]}
      </main>
      <Footer onNav={setPage} />
    </div>
  );
}
