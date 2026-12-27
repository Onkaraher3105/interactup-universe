import { useEffect, useRef, useState } from "react";
import { official, goals, items, steps, wa, linkedin } from "./data";
import { roles } from "./Universe";
export function local<T>(key: string, def: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? def;
    } catch {
      return def;
    }
  });
  function update(v: T) {
    set(v);
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      document.body.dataset.storage = "off";
    }
  }
  return [value, update] as const;
}
export function Finder({
  answers,
  save,
}: {
  answers: string[];
  save: (v: string[]) => void;
}) {
  const choices = [
    roles,
    ["Communication", "Business", "Social impact", "Careers", "Networking"],
    ["Storytelling", "Problem solving", "Organising", "Research", "Pitching"],
    items.slice(0, 9).map((i) => i[1]),
    goals,
  ];
  const [a, set] = useState(
    answers.length ? answers : choices.map((c) => c[0]),
  );
  return (
    <form
      className="box"
      onSubmit={(e) => {
        e.preventDefault();
        save(a);
        location.hash = "Dashboard";
      }}
    >
      <small>Smart Opportunity Finder</small>
      <h2>Find your starting point</h2>
      {[
        "Your role",
        "Main interest",
        "Skill to practise",
        "Preferred opportunity",
        "Your goal",
      ].map((q, i) => (
        <label key={q}>
          {q}
          <select
            value={a[i]}
            onChange={(e) =>
              set(a.map((v, j) => (i === j ? e.target.value : v)))
            }
          >
            {choices[i].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      ))}
      <p>
        Matches use your goal and format first, then your role, interests and
        skills. Your answers stay in this browser.
      </p>
      <button className="primary">Show my matches</button>
    </form>
  );
}
export function Roadmap({ goal }: { goal: string }) {
  const [done, set] = local<number[]>("progress-" + goal, []);
  return (
    <section className="box">
      <small>Growth roadmap · {done.length}/3</small>
      <h2>{goal}</h2>
      <progress value={done.length} max="3" aria-label="Milestones complete" />
      {steps[goals.indexOf(goal)].map((s, i) => (
        <label key={s}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() =>
              set(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])
            }
          />
          {s}
        </label>
      ))}
    </section>
  );
}
export function Estimate() {
  const [n, set] = useState("20"),
    [days, D] = useState(2);
  return (
    <section className="box">
      <small>New Delhi · University immersion</small>
      <h2>Plan a cohort</h2>
      <label>
        Students
        <input
          type="number"
          min="1"
          max="10000"
          value={n}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <label>
        Programme length
        <select value={days} onChange={(e) => D(+e.target.value)}>
          {[2, 3, 4, 5, 6, 7].map((x) => (
            <option value={x} key={x}>
              {x} days · {x === 2 ? "Core" : "Extended"}
            </option>
          ))}
        </select>
      </label>
      <h3 aria-live="polite">
        {+n > 0 && +n <= 10000 && Number.isInteger(+n)
          ? "From ₹" + (+n * days * 3000).toLocaleString("en-IN")
          : "Enter 1–10,000 students"}
      </h3>
      <p>
        Based on the{" "}
        <a href={official + "immersion.html"}>published starting rate</a> of
        ₹3,000 per student per day. Confirm group size, inclusions and final
        costs with InteractUp.
      </p>
      <a className="btn" href="#Contact">
        Discuss a cohort
      </a>
    </section>
  );
}
export function Contact({ role }: { role: string }) {
  const [draft, set] = useState("");
  return (
    <div className="split">
      <div>
        <small>Contact InteractUp</small>
        <h2>Start a conversation</h2>
        <p>WhatsApp · +91 83838 48516</p>
        <div className="row">
          <a href={wa}>Join WhatsApp ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
          <a href={official}>Official site ↗</a>
        </div>
        {[
          [
            "How do I join?",
            "Open the WhatsApp invite, review the group details and choose Join. Introduce your interests and ask for the next session.",
          ],
          [
            "Is membership free?",
            "The speaking and leadership community is free. Separate programmes such as Delhi immersion have fees.",
          ],
          [
            "Can I propose an event?",
            "Include your audience, city, timing and the support you need in a partnership inquiry.",
          ],
          [
            "Where is my data?",
            "Preferences, saves, goals and practice counts use this browser only. Clear site data to reset. WhatsApp handles messages you choose to share.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <form
        className="box"
        onChange={() => set("")}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          set(
            "Hello InteractUp, I’m " +
              f.get("name") +
              ". Inquiry about " +
              f.get("subject") +
              ". " +
              f.get("message"),
          );
        }}
      >
        <label>
          Your name
          <input required name="name" pattern=".*\S.*" maxLength={60} />
        </label>
        <label>
          Inquiry
          <select name="subject" defaultValue={role}>
            {[
              ...roles,
              "Campus partnership",
              "Sponsorship",
              "Field research",
              "Volunteering",
              "General",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea
            required
            minLength={10}
            maxLength={700}
            name="message"
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim().length < 10
                  ? "Please write at least 10 characters."
                  : "",
              )
            }
          />
        </label>
        <button className="primary">Prepare message</button>
        <p>
          Review your draft before opening WhatsApp. Send it there yourself.
        </p>
        {draft && (
          <div role="status">
            <p>{draft}</p>
            <a
              className="btn"
              href={
                "https://wa.me/918383848516?text=" + encodeURIComponent(draft)
              }
            >
              Open WhatsApp ↗
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
const topics = [
  "What should every first-year student know?",
  "Pitch a club your campus needs.",
  "What did a mistake teach you?",
  "Make a case for a phone-free afternoon.",
  "Explain your favourite invention to a child.",
];
export function Lab() {
  const [topic, T] = useState(0),
    [duration, D] = useState(30),
    [left, L] = useState(0),
    [status, S] = useState(""),
    [audio, A] = useState(""),
    [count, C] = local("practice", 0);
  const recorder = useRef<MediaRecorder | null>(null),
    alive = useRef(true),
    end = useRef(0);
  function stop() {
    const r = recorder.current;
    if (r?.state === "recording") r.stop();
    r?.stream.getTracks().forEach((t) => t.stop());
    recorder.current = null;
  }
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stop();
    };
  }, []);
  useEffect(
    () => () => {
      if (audio) URL.revokeObjectURL(audio);
    },
    [audio],
  );
  useEffect(() => {
    if (!left) return;
    const timer = setInterval(() => {
      const n = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      L(n);
      if (!n) {
        clearInterval(timer);
        stop();
        C(count + 1);
        S("Finished");
      }
    }, 200);
    return () => clearInterval(timer);
  }, [!!left]);
  async function start(mic: boolean) {
    A("");
    S(mic ? "Waiting" : "Timer only");
    if (mic) {
      let stream: MediaStream | undefined;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!alive.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        const r = new MediaRecorder(stream);
        recorder.current = r;
        r.ondataavailable = (e) => {
          if (alive.current && e.data.size) A(URL.createObjectURL(e.data));
        };
        r.start();
        S("Recording");
      } catch {
        stream?.getTracks().forEach((t) => t.stop());
        S("Microphone unavailable · timer only");
      }
    }
    end.current = Date.now() + duration * 1000;
    L(duration);
  }
  return (
    <section className="box">
      <small>Confidence Lab · {count} completed</small>
      <h2>{topics[topic]}</h2>
      <progress
        max={duration}
        value={left || (status === "Finished" ? 0 : duration)}
        aria-label="Seconds remaining"
      />
      <h3>
        {left || (status === "Finished" ? 0 : duration)}s · {status || "Ready"}
      </h3>
      {left ? (
        <button
          onClick={() => {
            stop();
            L(0);
            S("Stopped");
          }}
        >
          Stop practice
        </button>
      ) : (
        <fieldset disabled={status === "Waiting"} className="row">
          {[30, 60].map((n) => (
            <button
              key={n}
              aria-pressed={n === duration}
              onClick={() => {
                D(n);
                S("");
                A("");
              }}
            >
              {n}s
            </button>
          ))}
          <button
            onClick={() => {
              T((topic + 1 + Math.floor(Math.random() * 4)) % 5);
              S("");
              A("");
            }}
          >
            New topic
          </button>
          <button className="primary" onClick={() => start(false)}>
            Start timer
          </button>
          <button onClick={() => start(true)}>Record & practise</button>
        </fieldset>
      )}
      {audio && <audio controls src={audio} />}
      {status === "Finished" && (
        <p>
          Could a listener repeat your main point? Did you give one example? Try
          again with a shorter opening and pause before your conclusion.
        </p>
      )}
      <p>
        Only Record & practise requests your microphone. Replay stays in memory
        until you leave or restart. Only the completed session count is saved.
        No speech scoring.
      </p>
    </section>
  );
}
