// playerUtils.js

const POSITIONS_LIST = [
  "goalkeeper",
  "centre-back",
  "left-back",
  "right-back",
  "defensive midfielder",
  "central midfielder",
  "attacking midfielder",
  "striker",
];

export const posGroup = (pos) => {
  if (!pos) return "MID";
  pos = pos.toLowerCase();
  if (POSITIONS_LIST.includes(pos)) {
    if (pos === "goalkeeper") return "GK";
    if (pos.includes("back") || pos.includes("defensive")) return "DEF";
    if (pos.includes("midfielder")) return "MID";
    if (pos.includes("striker")) return "FWD";
  }
  return "MID";
};

export const initials = (name) => {
  if (!name) return "??";
  const parts = name.trim().split(" ");
  return parts.map((p) => p[0]).join("");
};
