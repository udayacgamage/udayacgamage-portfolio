"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HighlightGlobe.module.css";

const milestones = [
  { title: "Presidential Appreciation Award", date: "January 2024", issuer: "President of Sri Lanka", mark: "★", label: "Recognition" },
  { title: "Python for Beginners", date: "January 2025", issuer: "University of Moratuwa", mark: "Py", label: "Programming" },
  { title: "Introduction to Cybersecurity", date: "June 2025", issuer: "Cisco Networking Academy", mark: "{ }", label: "Cybersecurity" },
  { title: "DevOps Foundations", date: "February 2026", issuer: "LinkedIn Learning · Continuous delivery and continuous integration", mark: "∞", label: "DevOps" },
  { title: "Security in the 6G Era", date: "April 2026", issuer: "IEEE ComSoc Student Branch Chapter, USJ", mark: "6G", label: "Wireless" },
  { title: "Problem Solving Fundamentals", date: "July 2026", issuer: "IEEE CS Student Branch Chapter, USJ · Time and space complexity", mark: "O(n)", label: "Algorithms" },
];

const rings = [
  { latitude: -65, count: 5 }, { latitude: -33, count: 9 },
  { latitude: 0, count: 12 }, { latitude: 33, count: 9 }, { latitude: 65, count: 5 },
];

export default function HighlightGlobe() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const globe = useRef<HTMLDivElement>(null);
  const yaw = useRef(0);
  const drag = useRef<{ start: number; yaw: number } | null>(null);
  const moved = useRef(false);

  function rotate(angle: number) {
    yaw.current = angle;
    globe.current?.style.setProperty("--yaw", angle + "deg");
  }

  function select(index: number) {
    const next = (index + milestones.length) % milestones.length;
    setSelected(next);
    setPlaying(false);
    rotate(-60 * next);
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || !globe.current) return;
    let frame = 0;
    let last = 0;
    function tick(now: number) {
      if (last) rotate(yaw.current + Math.min(now - last, 64) * 0.009);
      last = now;
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(globe.current.parentElement!);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [playing]);

  const current = milestones[selected];
  return (
    <section id="highlights" className="section wrap" aria-labelledby="highlight-heading">
      <div className="section-heading">
        <h2 id="highlight-heading" className="text-3xl md:text-4xl">Career highlights.</h2>
        <a className="text-link" href="https://www.linkedin.com/in/udaya-chathuranga/">View LinkedIn profile ↗</a>
      </div>
      <div className={styles.panel}>
        <div className={styles.stage} aria-hidden="true"
          onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return;
            moved.current = false;
            drag.current = { start: event.clientX, yaw: yaw.current };
          }}
          onPointerMove={event => {
            if (!drag.current || !event.isPrimary) return;
            const delta = event.clientX - drag.current.start;
            if (Math.abs(delta) < 4 && !moved.current) return;
            moved.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            setPlaying(false);
            rotate(drag.current.yaw + delta * 0.5);
          }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
          onLostPointerCapture={() => { drag.current = null; }}
          onPointerLeave={() => { if (!moved.current) drag.current = null; }}>
          <div ref={globe} className={styles.globe}>
            {rings.map(({ latitude, count }) => Array.from({ length: count }, (_, i) => {
              const milestone = latitude === 0 && i % 2 === 0 ? i / 2 : -1;
              const item = milestones[milestone];
              return <div key={latitude + "/" + i}
                className={styles.tile} data-feature={item ? milestone % 3 : undefined}
                style={{ transform: `rotateY(${i * 360 / count}deg) rotateX(${latitude}deg) translateZ(var(--radius))` }}
                onClick={item ? () => { if (!moved.current) select(milestone); } : undefined}>
                {item && <><b>{item.mark}</b><small>{item.label}</small></>}
              </div>;
            }))}
          </div>
        </div>
        <div className={styles.details}>
          <div aria-live="polite" aria-atomic="true">
            <p className={styles.date}>{current.date}</p>
            <h3>{current.title}</h3>
            <p>{current.issuer}</p>
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous highlight" onClick={() => select(selected - 1)}>←</button>
            <span>{selected + 1} / {milestones.length}</span>
            <button type="button" aria-label="Next highlight" onClick={() => select(selected + 1)}>→</button>
            <button type="button" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Spin"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
