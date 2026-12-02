import heroImg from "../assets/ufc.jpg";

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow rise d1">MMA · BJJ · Kickboxing · Boxing</p>
        <h1 className="hero-title rise d2">Train like it counts.</h1>
        <p className="hero-text rise d3">
          home for MMA, BJJ, kickboxing and boxing, open to beginners and fighters in Quetta. Real coaching, real sparring, a room that pushes you forward from your first class. Real coaching, real
          sparring, a room that pushes you forward from your first class.
        </p>
        <div className="hero-actions rise d4">
          <a href="#trial" className="btn btn-primary pulse">
            Book a trial class
          </a>
          <a href="#schedule" className="btn btn-ghost">
            View schedule
          </a>
        </div>
      </div>
      <img
        src={heroImg}
        alt="Undisputed Fight Club wolf logo"
        className="hero-image rise d3"
      />
    </section>
  );
}