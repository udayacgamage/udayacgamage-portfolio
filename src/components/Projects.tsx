"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import ProjectCube from "@/components/ProjectCube";
import ProjectThumbnail from "@/components/ProjectThumbnail";

const projects = [
  {
    name: "NetSphere",
    category: "Networking & IoT",
    additionalCategory: "Web applications",
    type: "NETWORK MONITORING PLATFORM",
    tagline: "Live ICMP monitoring and device inventory",
    description:
      "A network administration workspace built with Next.js and FastAPI. It probes devices in authorized subnets, stores latency and loss history, raises deduplicated outage alerts, and supports SNMPv3 bandwidth, LLDP topology, and role-based access.",
    tags: ["Next.js", "FastAPI", "SQLite", "PostgreSQL", "SNMPv3", "ICMP"],
    repo: "NetSphere",
    caseStudy: "/projects/netsphere",
  },
  {
    name: "Multi-Site Enterprise Network",
    category: "Networking & IoT",
    type: "CISCO PACKET TRACER LAB",
    tagline: "Redundant campus LANs for Colombo and Kandy",
    description:
      "A two-site enterprise network with segmented VLANs, redundant gateways, dynamic routing, and controlled internet access. The case study includes topology, configuration, and test evidence.",
    tags: ["Packet Tracer", "HSRP", "OSPF", "LACP", "ACLs"],
    caseStudy: "/projects/enterprise-network",
  },
  {
    name: "Cloudpath",
    category: "Networking & IoT",
    type: "NETWORKING & SIMULATION",
    tagline: "Interactive packet routing & topology simulation",
    description:
      "A self-paced cloud learning platform with 56 visual lessons, interactive models, and guided terminal-style labs. Includes local progress tracking, JSON backup and restore, and automated Node.js and Playwright tests.",
    tags: ["JavaScript", "Node.js", "Playwright", "56 lessons"],
    repo: "cloud-path",
  },
  {
    name: "BridgeM",
    category: "Networking & IoT",
    additionalCategory: "Mobile applications",
    type: "IOT TELEMETRY DASHBOARD",
    tagline: "Real-time structural IoT telemetry stream",
    description:
      "A React Native mobile application displaying real-time bridge sensor telemetry (load, vibration, vehicle counts, and alerts) streamed over MQTT and WebSockets.",
    tags: ["MQTT", "WebSockets", "React Native", "Expo"],
    repo: "IOT-bridge-app",
  },
  {
    name: "Ceylona",
    category: "Mobile applications",
    type: "AI TOURISM PLATFORM · IN DEVELOPMENT",
    tagline: "Discover Sri Lanka, plan a personal itinerary",
    description:
      "Building a cross-platform tourism app with AI itinerary planning and map-based discovery, using Flutter, the Gemini API, Google Maps, Firebase, and Node.js Cloud Functions.",
    tags: ["Flutter", "Firebase", "Gemini API", "Google Maps"],
    repo: "Ceylona",
  },
  {
    name: "UCHAT",
    category: "Mobile applications",
    type: "FLUTTER MESSAGING APP",
    tagline: "Direct & group real-time messaging",
    description:
      "A cross-platform mobile chat application featuring real-time 1-on-1 and group messaging, typing indicators, read receipts, and media attachments via Firebase.",
    tags: ["Flutter", "Dart", "Firebase", "Riverpod"],
    repo: "UCHAT-app",
  },
  {
    name: "Frame",
    category: "Mobile applications",
    type: "REACT NATIVE SOCIAL APP",
    tagline: "Community post feeds & stories",
    description:
      "A mobile photo-sharing app built with Expo and Supabase, featuring chronological media feeds, user stories, bookmarking, and post interactions.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase"],
    repo: "Frame-social-media-app",
  },
  {
    name: "LensLoop",
    category: "Web applications",
    type: "EQUIPMENT LOGISTICS",
    tagline: "Inventory tracking & QR handovers",
    description:
      "A camera equipment rental platform with real-time inventory management, rental period reservations, gear compatibility checks, and QR code handovers.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    repo: "lens-loop",
  },
  {
    name: "USJ Pool Management",
    category: "Web applications",
    type: "UNIVERSITY OPERATIONS",
    tagline: "Lane booking & QR attendance system",
    description:
      "A web management system for the university swimming pool, coordinating lane reservations, coach schedules, and student attendance via QR code verification.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    repo: "pool-management-system",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All projects");
  const reduceMotion = useReducedMotion();
  const visible = projects.filter(
    (p) =>
      filter === "All projects" ||
      p.category === filter ||
      p.additionalCategory === filter,
  );
  return (
    <section id="projects" className="section wrap">
      <div className="section-divider" aria-hidden="true">
        <span className="section-divider-num">03</span>
        <span className="section-divider-title">SELECTED WORK</span>
        <span className="section-divider-line" />
      </div>

      <div className="section-heading">
        <div>
          <h2>Featured Projects</h2>
        </div>
        <a
          className="text-link"
          href="https://github.com/udayacgamage?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          All repositories ↗
        </a>
      </div>

      <ProjectCube projects={[projects[0], projects[1], projects[2], projects[3]]} />

      <div className="filters" aria-label="Filter projects">
        {[
          "All projects",
          "Networking & IoT",
          "Mobile applications",
          "Web applications",
        ].map((item) => (
          <button
            key={item}
            aria-pressed={filter === item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <motion.div layout={!reduceMotion} className="project-grid">
        <AnimatePresence initial={false} mode="popLayout">
        {visible.map((p) => {
          const href = p.caseStudy ?? `https://github.com/udayacgamage/${p.repo}`;
          const external = p.caseStudy ? {} : { target: "_blank", rel: "noopener noreferrer" };
          const action = p.caseStudy ? "Read Case Study" : "View Repository";
          return (
          <motion.article
            className="project-card project-card-visual" key={p.name}
            layout={!reduceMotion}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="project-thumbnail-link" href={href} {...external} aria-label={`${action} for ${p.name}`}>
              <ProjectThumbnail project={p.repo ?? "enterprise-network"} name={p.name} />
            </Link>
            <div>
              <div className="project-card-header">
                <span className="eyebrow">{p.type}</span>
                <Link
                  href={href}
                  {...external}
                  className="project-link-icon"
                  aria-label={`${action} for ${p.name}`}
                >
                  ↗
                </Link>
              </div>

              <h3 className="project-title">{p.name}</h3>
              <p className="project-tagline">{p.tagline}</p>
              <p className="project-desc">{p.description}</p>
            </div>

            <div className="project-card-footer">
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <Link
                className="project-action-link"
                href={href}
                {...external}
              >
                {action} ↗
              </Link>
            </div>
          </motion.article>
          );
        })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
