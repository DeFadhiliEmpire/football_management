import cn from "classnames";
import Logo from "./Logo.png";
import { AMBER } from "../constants";

function Header({ activePage, setPage }) {
  const tabs = ["Players", "Teams"];
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
        <div
          className="flex items-center cursor-pointer"
          onClick={() => setPage("Home")}
        >
          <Logo className="h-8 w-auto" />
          <span className="ml-2 text-sm font-bold">
            <span className="text-black">Football</span>
            <span className="text-orange-500">Hub</span>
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
          onClick={() => setPage("Signup")}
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

export default Header;
