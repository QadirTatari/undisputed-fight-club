import Reveal from "./Reveal";
import { SCHEDULE } from "../data/content";

export default function Schedule() {
  return (
    <section id="schedule" className="section container stack">
      <Reveal as="h2" className="section-title">
        Weekly schedule
      </Reveal>
      <Reveal className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Class</th>
              <th>Days</th>
              <th>Time</th>
              <th>Coach</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((row) => (
              <tr key={row.name}>
                <td className="strong">{row.name}</td>
                <td>{row.days}</td>
                <td>{row.time}</td>
                <td>{row.coach}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}