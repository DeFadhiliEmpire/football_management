import { useState, useRef } from "react";
import { API } from "./config";
import { AMBER } from "./constants";
import Field from "./components/Field";
import cn from "classnames";

const inputCls =
  "w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors";
const POSITIONS_LIST = [
  "goalkeeper",
  "centre-back",
  "right-back",
  "left-back",
  "defensive-midfielder",
  "central-midfielder",
  "attacking-midfielder",
  "right-winger",
  "left-winger",
  "centre-forward",
  "striker",
];

function PlayerApplicationForm() {
  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    position: "",
    previousTeam: "",
    contractDuration: "",
    playingStyle: "",
    email: "",
    password: "",
    phoneNumber: "",
  });
  const [photos, setPhotos] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const fileRef = useRef();

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function onPhotos(e) {
    const files = Array.from(e.target.files).slice(0, 3);
    setPhotos(files);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  }

  function validate() {
    const e = {};
    if (!form.email || !form.email.includes("@"))
      e.email = "Valid email required";
    if (!form.password || form.password.length < 6)
      e.password = "Min. 6 characters";
    if (!form.phoneNumber) e.phoneNumber = "Required";
    if (!form.age || form.age < 15 || form.age > 45)
      e.age = "Age must be 15–45";
    if (!form.height || form.height < 140 || form.height > 220)
      e.height = "Height 140–220 cm";
    if (!form.weight || form.weight < 40 || form.weight > 130)
      e.weight = "Weight 40–130 kg";
    if (!form.position) e.position = "Select a position";
    if (!form.previousTeam) e.previousTeam = "Required";
    if (!form.contractDuration || form.contractDuration < 1)
      e.contractDuration = "Min. 1 month";
    if (!form.playingStyle) e.playingStyle = "Describe your playing style";
    return e;
  }

  async function submit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) {
      setErrors(e2);
      return;
    }
    setErrors({});
    setStatus("loading");

    try {
      // Step 1: create user account
      const signupRes = await fetch(`${API}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          phoneNumber: form.phoneNumber,
          role: "player",
        }),
      });
      if (!signupRes.ok) {
        const d = await signupRes.json();
        throw new Error(d.error || "Signup failed");
      }

      // Step 2: log in to get token
      const loginRes = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      if (!loginRes.ok) {
        const d = await loginRes.json();
        throw new Error(d.error || "Login failed");
      }
      const { token } = await loginRes.json();

      // Step 3: submit application with photos
      const fd = new FormData();
      [
        "age",
        "height",
        "weight",
        "position",
        "previousTeam",
        "contractDuration",
        "playingStyle",
      ].forEach((k) => fd.append(k, form[k]));
      photos.forEach((f) => fd.append("photos", f));

      const appRes = await fetch(`${API}/applications/submit`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      if (!appRes.ok) {
        const d = await appRes.json();
        throw new Error(d.error || "Application failed");
      }

      setStatus("success");
    } catch (err) {
      setServerError(err.message);
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2"
          >
            <path
              d="M20 6L9 17l-5-5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="text-xl font-black text-gray-900 mb-2">
          Application Submitted!
        </h3>
        <p className="text-gray-400 text-sm max-w-sm mx-auto">
          Your application is being reviewed. Check your email for a
          verification link, then wait for the admin's decision.
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-5">
      {/* Account info */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          Account Details
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Email *" error={errors.email}>
            <input
              className={inputCls}
              type="email"
              placeholder="you@email.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
          <Field label="Password *" error={errors.password}>
            <input
              className={inputCls}
              type="password"
              placeholder="Min. 6 chars"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
            />
          </Field>
          <Field label="Phone *" error={errors.phoneNumber}>
            <input
              className={inputCls}
              placeholder="+254 700 000 000"
              value={form.phoneNumber}
              onChange={(e) => set("phoneNumber", e.target.value)}
            />
          </Field>
        </div>
      </div>

      {/* Player stats */}
      <div className="bg-gray-50 rounded-2xl p-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          Player Profile
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Field label="Age *" error={errors.age}>
            <input
              className={inputCls}
              type="number"
              placeholder="15–45"
              value={form.age}
              onChange={(e) => set("age", e.target.value)}
            />
          </Field>
          <Field label="Height (cm) *" error={errors.height}>
            <input
              className={inputCls}
              type="number"
              placeholder="e.g. 180"
              value={form.height}
              onChange={(e) => set("height", e.target.value)}
            />
          </Field>
          <Field label="Weight (kg) *" error={errors.weight}>
            <input
              className={inputCls}
              type="number"
              placeholder="e.g. 75"
              value={form.weight}
              onChange={(e) => set("weight", e.target.value)}
            />
          </Field>
          <Field label="Position *" error={errors.position}>
            <select
              className={inputCls}
              value={form.position}
              onChange={(e) => set("position", e.target.value)}
            >
              <option value="">Select position</option>
              {POSITIONS_LIST.map((p) => (
                <option key={p} value={p}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Previous Team *" error={errors.previousTeam}>
            <input
              className={inputCls}
              placeholder="Your last club"
              value={form.previousTeam}
              onChange={(e) => set("previousTeam", e.target.value)}
            />
          </Field>
          <Field
            label="Contract Duration (months) *"
            error={errors.contractDuration}
          >
            <input
              className={inputCls}
              type="number"
              placeholder="e.g. 12"
              value={form.contractDuration}
              onChange={(e) => set("contractDuration", e.target.value)}
            />
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Playing Style *" error={errors.playingStyle}>
            <textarea
              className={cn(inputCls, "h-24 py-3 resize-none")}
              placeholder="Describe how you play — strengths, style, key qualities..."
              value={form.playingStyle}
              onChange={(e) => set("playingStyle", e.target.value)}
            />
          </Field>
        </div>
      </div>

      {/* Photos */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Player Photos (up to 3)
        </label>
        <div
          onClick={() => fileRef.current.click()}
          className="w-full h-28 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center cursor-pointer hover:border-yellow-400 transition-colors bg-gray-50 gap-3"
        >
          {previews.length > 0 ? (
            previews.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`photo ${i + 1}`}
                className="h-20 w-20 rounded-xl object-cover border-2 border-white shadow"
              />
            ))
          ) : (
            <>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ccc"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <p className="text-sm text-gray-400">Click to upload photos</p>
            </>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          onChange={onPhotos}
          className="hidden"
        />
      </div>

      {status === "error" && (
        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-red-600 text-sm">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full h-12 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60"
        style={{ background: AMBER }}
      >
        {status === "loading" ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          "Submit Player Application"
        )}
      </button>
    </form>
  );
}

export default PlayerApplicationForm;
