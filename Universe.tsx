import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  Landmark,
  BriefcaseBusiness,
  Building2,
  Rocket,
  Users,
  Pause,
  Play,
} from "lucide-react";
export const roles = [
  "Students",
  "Colleges",
  "Professionals",
  "Companies",
  "Entrepreneurs",
  "Communities",
];
const icons = [
  GraduationCap,
  Landmark,
  BriefcaseBusiness,
  Building2,
  Rocket,
  Users,
];
const spots = [
  [29, 14, "100,180,255"],
  [75, 16, "178,131,255"],
  [90, 48, "249,126,211"],
  [72, 83, "171,124,255"],
  [29, 84, "80,210,255"],
  [10, 48, "92,245,215"],
] as const;
export function Universe() {
  const [paused, toggle] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      c = el.getContext("2d");
    if (!c) return;
    const reduced =
      paused || matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0,
      my = 0,
      id = 0,
      last = -100,
      visible = true;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      mx = (e.clientX - b.left) / b.width - 0.5;
      my = (e.clientY - b.top) / b.height - 0.5;
    };
    window.addEventListener("pointermove", move);
    const obs = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    obs.observe(el);
    const tau = Math.PI * 2,
      rand = Math.random;
    const stars = Array.from({ length: 1700 }, () => [
      rand() * 900 - 450,
      rand() * 800 - 400,
      rand() ** 5 * 1.5 + 0.25,
    ]);
    const globe = document.createElement("canvas");
    globe.width = globe.height = 900;
    const g = globe.getContext("2d")!;
    g.translate(450, 450);
    g.scale(2, 2);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 210);
    [
      "#112472",
      "#172aa0",
      "#374bdb",
      "#a8edff",
      "#336fff60",
      "#3748ff00",
    ].forEach((x, i) =>
      glow.addColorStop([0, 0.47, 0.646, 0.666, 0.69, 1][i], x),
    );
    g.fillStyle = glow;
    g.fillRect(-220, -220, 440, 440);
    g.globalCompositeOperation = "source-atop";
    let shade = g.createLinearGradient(-130, -80, 130, 80);
    shade.addColorStop(0, "#00eaff65");
    shade.addColorStop(0.46, "#02083d99");
    shade.addColorStop(1, "#be14ffab");
    g.fillStyle = shade;
    g.fillRect(-220, -220, 440, 440);
    g.globalCompositeOperation = "lighter";
    for (let j = 0; j < 44000; j++) {
      const a = rand() * tau,
        z = rand() * 2 - 1,
        r = 140 * Math.sqrt(1 - z * z),
        x = Math.cos(a) * r,
        y = Math.sin(a) * r;
      const wave = Math.sin(13 * z + 4 * Math.sin(a * 3) + a * 7);
      g.fillStyle = x + y > 15 ? "#d68aff" : "#56dfff";
      g.globalAlpha = rand() * (0.23 + 0.55 * wave ** 6);
      const s = 0.35 + rand() ** 5 * 1.6;
      g.fillRect(x, y, s, s);
    }
    function draw(ms: number) {
      if (!reduced) id = requestAnimationFrame(draw);
      if (!visible || ms - last < 33) return;
      last = ms;
      const ctx = c!,
        t = reduced ? 0 : ms * 0.00022;
      ctx.setTransform(1.5, 0, 0, 1.5, 600, 600);
      ctx.clearRect(-400, -400, 800, 800);
      ctx.fillStyle = "#a6caff";
      for (const [x, y, r] of stars) {
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(x + t * 5);
        ctx.fillRect(x + mx * r * 10, y + my * r * 10, r, r);
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          287 + i * 13,
          112 + i * 29,
          [-0.47, 0.55, -0.92, 0.98, 0][i] + mx * 0.08,
          0,
          tau,
        );
        ctx.strokeStyle = [
          "#6caaffae",
          "#be8bff98",
          "#50ccff55",
          "#ac78ff59",
          "#739fff4d",
        ][i];
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(mx * 11, my * 12);
      ctx.rotate(0.11 * Math.sin(t));
      ctx.drawImage(globe, -225, -225, 450, 450);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 54; i++) {
        ctx.beginPath();
        for (let k = 0; k < 130; k++) {
          const a = k * 0.049,
            r = 137 + 4 * Math.sin(6 * a + t + i * 0.14),
            x = r * Math.cos(a),
            y = r * Math.sin(a) * Math.cos(i * 0.055 + t * 0.24);
          ctx.lineTo(x * 0.89 - y * 0.46, y * 0.89 + x * 0.46);
        }
        ctx.strokeStyle = "#67aaff26";
        ctx.lineWidth = 0.68;
        ctx.stroke();
      }
      ctx.restore();
      for (let i = 0; i < 32; i++) {
        const a = t * (1 + (i % 3) * 0.3) + i * 13,
          b = [-0.47, 0.55, -0.92, 0.98, 0][i % 5] + mx * 0.08,
          x = (287 + (i % 5) * 13) * Math.cos(a),
          y = (112 + (i % 5) * 29) * Math.sin(a);
        ctx.beginPath();
        ctx.arc(
          x * Math.cos(b) - y * Math.sin(b),
          y * Math.cos(b) + x * Math.sin(b),
          (i % 4) + 1,
          0,
          tau,
        );
        ctx.shadowColor = i % 2 ? "#2adfff" : "#ae60ff";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }
    draw(0);
    return () => {
      cancelAnimationFrame(id);
      obs.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [paused]);
  return (
    <div className={paused ? "universe paused" : "universe"}>
      <canvas aria-hidden ref={ref} width="1200" height="1200" />
      <img className="core" alt="" src="./mark.svg" />
      {spots.map(([x, y, rgb], i) => {
        const Icon = icons[i];
        return (
          <a
            key={i}
            className="sat"
            href={"#" + roles[i]}
            style={
              {
                left: x + "%",
                top: y + "%",
                animationDelay: -i + "s",
                "--rgb": rgb,
              } as React.CSSProperties
            }
          >
            <span>
              <Icon />
            </span>
            {roles[i]}
          </a>
        );
      })}
      <button
        aria-label={paused ? "Resume motion" : "Pause motion"}
        className="icon pause"
        onClick={() => toggle(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
