"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ProjectThumbnail from "./ProjectThumbnail";
import styles from "./ProjectCube.module.css";

type CubeProject = {
  name: string;
  tagline: string;
  repo?: string;
  caseStudy?: string;
};

export default function ProjectCube({ projects }: { projects: readonly [CubeProject, CubeProject, CubeProject, CubeProject] }) {
  const scene = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const rotating = playing && !reduceMotion;
  const activeIndex = ((turn % projects.length) + projects.length) % projects.length;
  const active = projects[activeIndex];

  useEffect(() => {
    if (!scene.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.45 },
    );
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!rotating || !inView || hovered) return;
    const timer = window.setInterval(() => setTurn((value) => value + 1), 4200);
    return () => window.clearInterval(timer);
  }, [hovered, inView, rotating]);

  function step(direction: number) {
    setPlaying(false);
    setTurn((value) => value + direction);
  }

  return (
    <div className={styles.showcase} role="region" aria-label="Rotating project showcase">
      <div
        ref={scene}
        className={styles.scene}
        aria-hidden="true"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className={styles.shadow} />
        <div className={styles.tilt}>
          <div className={styles.cube} style={{ transform: `rotateY(${-90 * turn - 16}deg)` }}>
            {projects.map((project, index) => (
              <div className={styles.face} key={project.name} style={{ "--face-angle": `${index * 90}deg` } as CSSProperties}>
                {project.caseStudy === "/projects/enterprise-network" ? (
                  <Image
                    src="/enterprise-network/topology-overview.png"
                    alt=""
                    fill
                    sizes="280px"
                    unoptimized
                    className={styles.topology}
                  />
                ) : (
                  <ProjectThumbnail project={project.repo ?? ""} name={project.name} />
                )}
              </div>
            ))}
            <div className={`${styles.face} ${styles.cap} ${styles.top}`} />
            <div className={`${styles.face} ${styles.cap} ${styles.bottom}`} />
          </div>
        </div>
      </div>
      <div className={styles.details}>
        <div aria-live={rotating ? "off" : "polite"} aria-atomic="true">
          <h3>{active.name}</h3>
          <p>{active.tagline}</p>
        </div>
        <Link
          className="text-link"
          href={active.caseStudy ?? `https://github.com/udayacgamage/${active.repo}`}
          target={active.caseStudy ? undefined : "_blank"}
          rel={active.caseStudy ? undefined : "noopener noreferrer"}
          onFocus={() => setPlaying(false)}
        >
          {active.caseStudy ? "Read case study" : "View repository"} ↗
        </Link>
        <div className={styles.controls}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous project">←</button>
          <span aria-label={`Project ${activeIndex + 1} of ${projects.length}`}>{activeIndex + 1} / {projects.length}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next project">→</button>
          {!reduceMotion && (
            <button type="button" className={styles.play} onClick={() => setPlaying((value) => !value)}>
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
