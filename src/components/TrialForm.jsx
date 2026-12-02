import { useState } from "react";
// CHANGE THIS to wherever your PROGRAMS list lives (an array of { id, title }).
import { PROGRAMS } from "../data";

const NAME_RE = /^[\p{L}\p{M}' .-]{2,60}$/u;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?\d[\d\s-]{8,14}$/;
const COOLDOWN_MS = 10 * 60 * 1000; // one request per 10 minutes per browser
const MIN_FILL_MS = 2000; // humans take longer than 2 seconds

// Remove control characters and angle brackets, trim, cap the length.
const clean = (s, max) =>
  String(s).replace(/[\u0000-\u001F\u007F<>]/g, "").trim().slice(0, max);

function lastSent() {
  try {
    return Number(localStorage.getItem("trial_last_sent")) || 0;
  } catch {
    return 0;
  }
}

function markSent() {
  try {
    localStorage.setItem("trial_last_sent", String(Date.now()));
  } catch {
    /* storage can be blocked; ignore */
  }
}

// TODO: connect your form service here (EmailJS, FormSubmit, etc.).
// Never put a private/secret key in this file; frontend code is public.
async function sendTrialRequest(payload) {
  // Example shape only:
  // const res = await fetch("YOUR_FORM_ENDPOINT", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // });
  // if (!res.ok) throw new Error("Request failed");
  return payload;
}

export default function TrialForm() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    program: PROGRAMS[0].title,
    website: "", // honeypot: real visitors never fill this
  });
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Bots: fill the hidden field or submit instantly. Pretend success.
    if (form.website || Date.now() - startedAt < MIN_FILL_MS) {
      setStatus("sent");
      return;
    }

    if (Date.now() - lastSent() < COOLDOWN_MS) {
      setError("You already sent a request. Please wait a few minutes before trying again.");
      return;
    }

    const name = clean(form.name, 60);
    const contact = clean(form.contact, 80);
    const program = PROGRAMS.some((p) => p.title === form.program) ? form.program : "";

    if (!NAME_RE.test(name)) {
      setError("Please enter your real name (letters only, 2 to 60 characters).");
      return;
    }
    if (!EMAIL_RE.test(contact) && !PHONE_RE.test(contact)) {
      setError("Please enter a valid email address or phone number.");
      return;
    }
    if (!program) {
      setError("Please choose a program.");
      return;
    }

    setStatus("sending");
    try {
      await sendTrialRequest({ name, contact, program });
      markSent();
      setForm((f) => ({ ...f, name }));
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again or message us on WhatsApp.");
    }
  };

  return (
    <section id="trial" className="trial">
      <div className="container trial-grid">
        <div className="stack-sm">
          <h2 className="trial-title">Book your first class</h2>
          <p className="trial-text">
            Tell us a bit about you and we'll confirm your session. No experience needed.
          </p>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          {status === "sent" ? (
            <p className="form-done" role="status">
              Thanks, {form.name || "champ"}. We'll contact you soon to confirm your class.
            </p>
          ) : (
            <>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={60}
                value={form.name}
                onChange={onChange}
                autoComplete="name"
              />

              <label htmlFor="contact">Phone or email</label>
              <input
                id="contact"
                name="contact"
                type="text"
                required
                maxLength={80}
                value={form.contact}
                onChange={onChange}
              />

              <label htmlFor="program">Program</label>
              <select id="program" name="program" value={form.program} onChange={onChange}>
                {PROGRAMS.map((p) => (
                  <option key={p.id}>{p.title}</option>
                ))}
              </select>

              {/* Honeypot field for bots */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="website">Leave this empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={onChange}
                />
              </div>

              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Request my trial"}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
