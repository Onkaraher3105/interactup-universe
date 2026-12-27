import india from "@svg-maps/india";
import { useState } from "react";
const cities = ["Delhi NCR", "Mumbai", "Pune", "Bengaluru", "Kolkata"];
const points = [
  [187, 204],
  [95, 424],
  [115, 437],
  [192, 550],
  [412, 348],
];
export default function Network() {
  const [active, set] = useState(0);
  return (
    <section className="split">
      <svg
        viewBox={india.viewBox}
        aria-label="India, selected past fieldwork locations"
        role="img"
      >
        {india.locations.map((l: { id: string; path: string }) => (
          <path key={l.id} d={l.path} fill="#303e8977" stroke="#7787ff" />
        ))}
        {points.map(([x, y], i) => (
          <path
            key={i}
            className="line"
            d={"M" + points[active].join(" ") + " Q 230 260 " + x + " " + y}
            stroke="#52cbff"
            fill="none"
            strokeWidth="3"
          />
        ))}
        {points.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === active ? 10 : 7}
            fill={i === active ? "#ff9ae5" : "#4cefff"}
            onClick={() => set(i)}
            style={{ cursor: "pointer" }}
          />
        ))}
      </svg>
      <div>
        <small>India network</small>
        <h2>Where teams worked</h2>
        <div className="row">
          {cities.map((city, i) => (
            <button
              aria-pressed={active === i}
              key={city}
              onClick={() => set(i)}
            >
              {city}
            </button>
          ))}
        </div>
        <p>
          {cities[active]} was part of InteractUp’s past Mystery Audit project.
          Lines connect selected locations for comparison and do not indicate
          travel routes or permanent offices.
        </p>
        <a href="https://mapsvg.com/maps/india">MapSVG via @svg-maps/india</a> ·{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> ·
        adapted colours and markers
      </div>
    </section>
  );
}
