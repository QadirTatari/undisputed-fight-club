// Pure-CSS auto-sliding marquee. No JavaScript timers needed.
// Put your photos in src/assets/ and import them here.
import "./Achievements.css";

import ach1 from "./assets/achievement-1.jpg";
import ach2 from "./assets/achievement-2.jpg";
import ach3 from "./assets/achievement-3.jpg";
import ach4 from "./assets/achievement-4.jpg";
import ach5 from "./assets/achievement-5.jpg";

/* ---------- Edit this array to change the slides ---------- */

const ACHIEVEMENTS = [
  { img: ach1, title: "National BJJ No-Gi Gold Medal", note: "26 Feb 2024 · Pakistan grappling federation" },
  { img: ach2, title: "Hamaray Hero Award", note: "2026 · PSL-2026" },
  { img: ach3, title: "National MMA Bronze Medal", note: "2022 · National Fighting Tournament (NFT)" },
  { img: ach4, title: "Black Belt, By Pakistan Ju-Jitsu Federation", note: "2026" },
  { img: ach5, title: "First BJJ Blue and Purple Belt in Balochistan", note: "10 April 2026" },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section container stack"
      aria-label="Academy achievements"
    >
      <h2 className="section-title">Achievements</h2>

      <div className="ach-marquee">
        <div className="ach-track">
          {/* The list is rendered twice so the loop is seamless. */}
          {[0, 1].map((copy) => (
            <div className="ach-group" key={copy} aria-hidden={copy === 1}>
              {ACHIEVEMENTS.map((a) => (
                <figure className="ach-slide" key={a.title}>
                  <img src={a.img} alt={copy === 0 ? a.title : ""} loading="lazy" />
                  <figcaption>
                    <strong>{a.title}</strong>
                    <span>{a.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
