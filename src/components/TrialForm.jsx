import { useState } from "react";
import { PROGRAMS } from "../data/content";

// Get your free access key at https://web3forms.com (enter qadirali1506@gmail.com
// there and the key is emailed to you). This key is safe to keep in frontend code.
// Requests are delivered to the email the key was created with.
const ACCESS_KEY = "ab9aefbf-9c06-4275-bb5d-eafc1d6885a7";

export default function TrialForm() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    program: PROGRAMS[0].title,
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New trial request: ${form.name}`,
          from_name: "Undisputed Fight Club website",
          name: form.name,
          contact: form.contact,
          program: form.program,
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "sent" : "error");
    } catch {
      setStatus("error");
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

        <form className="form" onSubmit={onSubmit}>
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
                value={form.contact}
                onChange={onChange}
              />

              <label htmlFor="program">Program</label>
              <select id="program" name="program" value={form.program} onChange={onChange}>
                {PROGRAMS.map((p) => (
                  <option key={p.id}>{p.title}</option>
                ))}
              </select>

              {status === "error" && (
                <p role="alert">
                  Something went wrong and your request was not sent. Please try again, or
                  message us on WhatsApp.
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
