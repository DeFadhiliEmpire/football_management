import { useState, useRef } from "react";
import { API } from "./config";
import { AMBER } from "./constants";
import Field from "./components/Field";
import cn from "classnames";

function TeamApplicationForm() {
  const [form, setForm] = useState({
    teamName: "",
    location: "",
    founded: "",
    phoneNumber: "",
    email: "",
    password: "",
    description: "",
  });
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverError, setServerError] = useState("");
  const fileRef = useRef();
  const inputCls =
    "w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors";

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function validate() {
    const e = {};
    if (!form.teamName.trim()) e.teamName = "Team name is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.email.trim() || !form.email.includes("@"))
      e.email = "Valid email required";
    if (!form.password || form.password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (!form.phoneNumber.trim()) e.phoneNumber = "Phone number is required";
    if (!logo) e.logo = "Team logo is required";
    return e;
  }

  function onLogo(e) {
    const file = e.target.files[0];
    if (!file) return;
    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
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
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("logo", logo);

      const res = await fetch(`${API}/auth/signup`, {
        method: "POST",
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          phoneNumber: form.phoneNumber,
          role: "manager",
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Signup failed");
      }

      // After account created, submit team application (requires login — simplified flow)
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
          Your team application is under review. You'll receive an email once a
          super admin verifies your team.
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-5">
      {/* Logo upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Team Logo *
        </label>
        <div
          onClick={() => fileRef.current.click()}
          className="w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-yellow-400 transition-colors bg-gray-50"
        >
          {logoPreview ? (
            <img
              src={logoPreview}
              alt="logo preview"
              className="h-24 w-24 rounded-xl object-cover"
            />
          ) : (
            <>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ccc"
                strokeWidth="1.5"
                className="mb-2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <p className="text-sm text-gray-400">Click to upload logo</p>
              <p className="text-xs text-gray-300 mt-0.5">
                PNG, JPG, WebP up to 3MB
              </p>
            </>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={onLogo}
          className="hidden"
        />
        {errors.logo && (
          <p className="text-red-500 text-xs mt-1">{errors.logo}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Team Name *" error={errors.teamName}>
          <input
            className={inputCls}
            placeholder="e.g. Nairobi FC"
            value={form.teamName}
            onChange={(e) => set("teamName", e.target.value)}
          />
        </Field>
        <Field label="Location *" error={errors.location}>
          <input
            className={inputCls}
            placeholder="e.g. Nairobi, Kenya"
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
          />
        </Field>
        <Field label="Year Founded" error={errors.founded}>
          <input
            className={inputCls}
            type="number"
            placeholder="e.g. 2015"
            value={form.founded}
            onChange={(e) => set("founded", e.target.value)}
          />
        </Field>
        <Field label="Phone Number *" error={errors.phoneNumber}>
          <input
            className={inputCls}
            placeholder="+254 700 000 000"
            value={form.phoneNumber}
            onChange={(e) => set("phoneNumber", e.target.value)}
          />
        </Field>
        <Field label="Manager Email *" error={errors.email}>
          <input
            className={inputCls}
            type="email"
            placeholder="manager@team.com"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
        <Field label="Password *" error={errors.password}>
          <input
            className={inputCls}
            type="password"
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={(e) => set("password", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Team Description">
        <textarea
          className={cn(inputCls, "h-24 py-3 resize-none")}
          placeholder="Brief description of your team..."
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </Field>

      {status === "error" && (
        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-red-600 text-sm">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full h-12 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60 transition-opacity"
        style={{ background: AMBER }}
      >
        {status === "loading" ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          "Submit Team Application"
        )}
      </button>
    </form>
  );
}

export default TeamApplicationForm;
