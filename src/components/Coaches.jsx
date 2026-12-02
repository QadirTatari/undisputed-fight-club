import Reveal from "./Reveal";
import { COACHES } from "../data/content";
import coachImg from "../assets/asif.jpg";

export default function Coaches() {
  return (
    <section id="coaches" className="section section-alt">
      <div className="container stack">
        <Reveal as="h2" className="section-title">
          Your coach
        </Reveal>
        <div className="grid grid-3">
          {COACHES.map((c) => (
            <Reveal as="article" key={c.name} className="coach">
              <img src={coachImg} alt="" />
              <h3 className="card-title">{c.name}</h3>
              <p className="muted">{c.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}