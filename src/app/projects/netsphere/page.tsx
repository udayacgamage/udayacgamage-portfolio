import type { Metadata } from "next";
import Link from "next/link";
import {
  backendModules,
  projectPath,
  rbacMatrix,
  repoUrl,
  runCommands,
  securityControls,
  technologyStack,
  testSuites,
} from "./netsphere-data";
import styles from "../enterprise-network/network.module.css";

export const metadata: Metadata = {
  title: "NetSphere — Network Monitoring Platform | Udaya Chathuranga",
  description:
    "Architecture, security model, live ICMP/SNMPv3/LLDP monitoring pipeline, and test coverage for NetSphere, a Next.js and FastAPI network administration workspace.",
  alternates: { canonical: projectPath },
  openGraph: {
    title: "NetSphere — Network Monitoring Platform | Udaya Chathuranga",
    description:
      "Case study covering live ICMP reachability monitoring, SNMPv3 telemetry, LLDP topology, RBAC security, and latency diagnostics in NetSphere.",
    url: projectPath,
  },
};

function DataTable({ title, columns, rows }: { title: string; columns: string[]; rows: string[][] }) {
  return (
    <div className={styles.table} tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, index) => (
                <td key={columns[index + 1]}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function NetSphereCaseStudy() {
  return (
    <article className={`wrap ${styles.study}`} id="home">
      <header className={styles.hero}>
        <Link href="/#projects" className="text-link">
          ← Featured projects
        </Link>
        <p className="eyebrow">Next.js · FastAPI · Network Operations · v0.3</p>
        <h1>NetSphere network monitoring platform</h1>
        <p className={styles.lede}>
          I built NetSphere as a local-first network administration workspace combining a Next.js
          interface with a FastAPI backend. It enforces administrator-authorized subnet boundaries,
          runs live ICMP reachability and SNMPv3 telemetry collection, discovers LLDP and neighbor
          links, and records an audited history of outages and operator actions.
        </p>
        <div className="actions">
          <a className="button" href={repoUrl} target="_blank" rel="noopener noreferrer">
            View Repository on GitHub ↗
          </a>
        </div>
        <dl className={styles.stats}>
          <div>
            <dt>Poll cycle &amp; probes</dt>
            <dd>30 s · 3 ICMP</dd>
          </div>
          <div>
            <dt>RBAC roles</dt>
            <dd>3</dd>
          </div>
          <div>
            <dt>Backend tests</dt>
            <dd>36</dd>
          </div>
        </dl>
        <nav className={styles.contents} aria-label="Case study sections">
          <a href="#architecture">Architecture</a>
          <a href="#monitoring">Monitoring &amp; telemetry</a>
          <a href="#diagnostics">Diagnostics &amp; topology</a>
          <a href="#security">Security &amp; RBAC</a>
          <a href="#testing">Tests &amp; setup</a>
          <a href="#limitations">Limitations</a>
        </nav>
      </header>

      <section id="architecture">
        <h2>Architecture and technology stack</h2>
        <p>
          NetSphere separates the browser UI from backend network operations through a server-side
          Next.js proxy under <code>/api/workspace/*</code>. Credentials stay out of browser local
          storage, and the backend can run directly on SQLite for single-host labs or against
          PostgreSQL 17 using the included Docker Compose stack. A separate sample-data demo
          dashboard remains available at the root route without mixing with saved workspace records.
        </p>
        <figure className={styles.figure}>
          <div className={styles.wan}>
            <span>
              Next.js 16 UI
              <small>/workspace + server proxy</small>
            </span>
            <i aria-hidden="true">↔</i>
            <span>
              FastAPI Backend
              <small>Auth, RBAC, REST API</small>
            </span>
            <i aria-hidden="true">↔</i>
            <span>
              Collector Loop
              <small>ICMP, SNMPv3, LLDP, ARP</small>
            </span>
          </div>
          <figcaption>
            Request and telemetry path. The Next.js proxy forwards workspace requests to{" "}
            <code>NETSPHERE_BACKEND_URL</code> while the lease-coordinated background collector
            writes measurements and transition events to SQLite or PostgreSQL.
          </figcaption>
        </figure>
        <DataTable title="Technology stack" columns={["Layer", "Implementation"]} rows={technologyStack} />
        <DataTable title="Backend module breakdown" columns={["Module", "Responsibility"]} rows={backendModules} />
      </section>

      <section id="monitoring">
        <h2>Live monitoring, discovery, and alerting</h2>
        <div className={styles.split}>
          <div>
            <h3>ICMP collector &amp; retention</h3>
            <p>
              Devices belonging to administrator-authorized CIDR subnets are probed every 30 seconds
              with 3 ICMP packets per cycle. Measurements and state transitions are kept on a
              rolling 7-day retention window, with cleanup running even when no devices are eligible.
            </p>
            <p>
              Readings older than three minutes are marked <code>Stale</code>, and collector errors
              are tracked separately from ICMP timeouts. The workspace polls every 5 seconds and
              renders the latest 120 samples in timestamp-scaled SVG latency graphs that break the
              line across missing replies or gaps longer than three minutes.
            </p>
          </div>
          <div>
            <h3>Deduplicated alerts &amp; webhooks</h3>
            <p>
              Reachability events are written to <code>monitor_events</code> only when a device
              changes state or initially fails to respond, preventing alert floods during prolonged
              outages.
            </p>
            <p>
              When <code>NETSPHERE_ALERT_WEBHOOK</code> is configured, recorded reachability events
              (including retained undelivered events) are pushed over HTTPS JSON with an{" "}
              <code>Idempotency-Key</code> header so downstream receivers can safely deduplicate.
            </p>
          </div>
        </div>
        <div className={styles.split}>
          <div>
            <h3>SNMPv3 bandwidth &amp; resources</h3>
            <p>
              Using Net-SNMP <code>snmpget</code> with the service account&apos;s{" "}
              <code>snmp.conf</code> authPriv profile, NetSphere polls up to eight configured IF-MIB
              interface indices per device to compute inbound and outbound Mbps. Counter resets and
              long gaps establish a fresh baseline automatically.
            </p>
            <p>
              Optional vendor scalar OIDs configured via <code>NETSPHERE_RESOURCE_OIDS</code> collect
              percentage CPU and RAM metrics over the same SNMPv3 profile.
            </p>
          </div>
          <div>
            <h3>Neighbor discovery &amp; RouterOS QoS</h3>
            <p>
              Each cycle reads the collector host&apos;s IPv4 ARP cache on Windows or{" "}
              <code>iproute2</code> neighbor table on Linux, automatically adding observed hosts
              that fall inside authorized subnets and grouping inventory by neighbor interface.
            </p>
            <p>
              For MikroTik RouterOS v7 environments with HTTPS REST enabled and a trusted
              certificate, administrators can review and confirm named simple-queue limits directly
              from Monitoring, with actions logged to the audit trail.
            </p>
          </div>
        </div>
      </section>

      <section id="diagnostics">
        <h2>Device investigation, diagnostics, and LLDP topology</h2>
        <p>
          Selecting any device under Device investigation exposes three views: a unified{" "}
          <strong>Timeline</strong> (merging up to 120 entries per source plus QoS audit entries for
          administrators), an <strong>Evaluation</strong> workbench, and <strong>LLDP links</strong>.
        </p>
        <div className={styles.split}>
          <div>
            <h3>Latency anomaly diagnostics</h3>
            <p>
              Each responsive latency reading is compared against a preceding window of 32 to 120
              readings using a one-dimensional isolation forest alongside an upper bound of six
              median absolute deviations (6×MAD) above the observed maximum, with a 1 ms minimum
              tolerance.
            </p>
            <p>
              Administrators can label completed, non-overlapping normal and incident windows in
              local time to score the detector (default 50 ms threshold) with false-alert episodes
              normalized to 24 hours of observed normal exposure, and print/export the report via
              the browser.
            </p>
          </div>
          <div>
            <h3>Physical LLDP switch links</h3>
            <p>
              When <code>NETSPHERE_LLDP_DEVICES</code> lists authorized switch IPs, the collector
              queries LLDP-MIB via <code>snmpwalk</code> over SNMPv3 and joins local port
              identifiers to advertised remote chassis, system, and port identifiers.
            </p>
            <p>
              Each successful poll atomically replaces the switch&apos;s previous snapshot
              (including empty neighbor tables), while failed polls preserve the last good timestamp
              and link list.
            </p>
          </div>
        </div>
      </section>

      <section id="security">
        <h2>Authentication, RBAC, and subnet controls</h2>
        <p>
          Access control is enforced in the FastAPI backend rather than relying on UI hiding. Every
          device IPv4/IPv6 address is validated and canonicalized for uniqueness, and active probing
          is strictly gated by administrator-approved CIDR ranges.
        </p>
        <DataTable
          title="Role-based permission matrix"
          columns={[
            "Role",
            "View inventory",
            "Add devices",
            "Delete devices",
            "Create/list users",
            "View audit",
            "Authorize subnets",
          ]}
          rows={rbacMatrix}
        />
        <DataTable
          title="Security and operational safeguards"
          columns={["Control", "Behavior"]}
          rows={securityControls}
        />
      </section>

      <section id="testing">
        <h2>Automated test coverage and local setup</h2>
        <p>
          The backend includes 36 automated tests across five test modules covering authentication,
          RBAC boundaries, subnet authorization, collector leases, retention cleanup, SNMPv3/LLDP
          adapters, and webhook/RouterOS operations.
        </p>
        <DataTable title="Backend test suites" columns={["Suite", "Coverage"]} rows={testSuites} />
        <div className={styles.commandList}>
          {runCommands.map(([label, commands]) => (
            <details key={label}>
              <summary>{label}</summary>
              <pre>
                <code>{commands}</code>
              </pre>
            </details>
          ))}
        </div>
      </section>

      <section id="limitations">
        <h2>Limitations and operational notes</h2>
        <p>
          SQLite and PostgreSQL share the same schema and queries, but switching backends starts a
          separate workspace rather than automatically migrating SQLite records. The Docker Compose
          PostgreSQL stack is included in the repository, though PostgreSQL runtime behavior was not
          executed on the local development machine where Docker and PostgreSQL were not installed.
        </p>
        <p>
          Latency anomaly findings are surfaced as investigative leads and do not carry a formal
          predictive accuracy benchmark. In containerized deployments, ARP/neighbor discovery sees
          only the container&apos;s own network namespace unless physical switch evidence is
          collected via LLDP. Production HTTPS termination, automated backups, and account recovery
          remain deployment responsibilities.
        </p>
      </section>
    </article>
  );
}
