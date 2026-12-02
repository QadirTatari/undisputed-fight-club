import Reveal from "./Reveal";
import { PROGRAMS } from "../data/content";

export default function Programs() {
  return (
    <section id="programs" className="section section-alt">
      <div className="container stack">
        <Reveal className="stack-sm">
          <h2 className="section-title">Programs</h2>
          <p className="muted section-sub">
            Pick a discipline or combine them. Every class has a beginner-friendly path.
          </p>
        </Reveal>
        <div className="grid grid-4">
          {PROGRAMS.map((p, i) => (
            <Reveal as="article" key={p.id} className="card card-dark">
              <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="card-title">{p.title}</h3>
              <p className="muted">{p.text}</p>
              <a href="#schedule" className="card-link">
                See classes →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}