import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cliChecks, developmentPhases, inventory, projectPath, stormControlEvidence, technologyStack, tests, vlans } from "./network-data";
import styles from "./network.module.css";

export const metadata: Metadata = {
  title: "Multi-Site Enterprise Network | Udaya Chathuranga",
  description: "A Cisco Packet Tracer case study covering a redundant two-site enterprise network, its security controls, and the test evidence.",
  alternates: { canonical: projectPath },
  openGraph: {
    title: "Multi-Site Enterprise Network | Udaya Chathuranga",
    description: "Topology, routing, high availability, security, and test evidence from a two-site Cisco Packet Tracer lab.",
    url: projectPath,
  },
};

function DataTable({ title, columns, rows }: { title: string; columns: string[]; rows: string[][] }) {
  return (
    <div className={styles.table} tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...values]) => (
          <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function EvidenceSlot({ title, children }: { title: string; children: string }) {
  return <div className={styles.slot}><strong>{title}</strong><p>{children}</p></div>;
}

const evidenceScreenshots = [
  ["isp-router-links", "ISP router links", "The three routed interfaces show up/up, and CDP lists HQ-R1 and BR-R1."],
  ["branch-router-links", "Kandy branch router links", "BR-R1 shows three routed interfaces up/up and discovers both branch multilayer switches and the ISP router."],
  ["hq-staff-switch", "Colombo Staff access switch", "HQ-ASW3 shows Staff ports in VLAN 30, the server port in VLAN 40, two connected trunks, and unused ports disabled in VLAN 998."],
  ["branch-staff-switch", "Kandy Staff access switch", "BR-ASW3 shows the matching Staff and server VLAN assignments and two connected trunks."],
  ["hq-admin-dhcp", "Colombo Admin DHCP lease", "HQ-ADMIN1 received 10.1.10.102/24, with gateway 10.1.10.1 and DNS server 10.1.40.10."],
  ["hq-staff-reachability", "Colombo Staff reachability", "HQ-STAFF1 reached its gateway and local services server. All four probes to the Admin gateway returned destination unreachable."],
];

function Screenshot({ file, title, detail, width, height }: {
  file: string;
  title: string;
  detail: string;
  width: number;
  height: number;
}) {
  const src = `/enterprise-network/${file}.png`;
  return (
    <figure className={`${styles.figure} ${styles.screenshot}`}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${title}`}>
        <Image src={src} width={width} height={height} alt={title} unoptimized />
        <span className={styles.zoom}>Open full size ↗</span>
      </a>
      <figcaption>
        <strong>{title}</strong>
        <p>{detail}</p>
      </figcaption>
    </figure>
  );
}

export default function EnterpriseNetwork() {
  return (
    <article className={`wrap ${styles.study}`} id="home">
      <header className={styles.hero}>
        <Link href="/#projects" className="text-link">← Featured projects</Link>
        <p className="eyebrow">Cisco Packet Tracer · Phase 12</p>
        <h1>Secure multi-site enterprise network</h1>
        <p className={styles.lede}>I designed a simulated enterprise network connecting Colombo HQ and a Kandy branch. The LAN design gives each site redundant gateway and switching paths, isolates departments, and controls access to management services and the simulated internet.</p>
        <dl className={styles.stats}>
          <div><dt>Sites</dt><dd>2</dd></div>
          <div><dt>Routers and switches</dt><dd>13</dd></div>
          <div><dt>Workstations</dt><dd>12</dd></div>
        </dl>
        <nav className={styles.contents} aria-label="Case study sections">
          <a href="#implementation">Tech stack and phases</a><a href="#topology">Topology</a><a href="#design">Network design</a><a href="#security">Security</a><a href="#evidence">Test evidence</a><a href="#cli">CLI appendix</a><a href="#limitations">Limitations</a>
        </nav>
      </header>

      <section id="implementation">
        <h2>Tech stack and development phases</h2>
        <DataTable title="Technology stack" columns={["Area", "Tools, protocols, and controls"]} rows={technologyStack} />
        <DataTable title="Implementation and validation timeline" columns={["Phase", "Workstream", "Scope and outcome"]} rows={developmentPhases} />
      </section>

      <section id="topology">
        <h2>Topology and inventory</h2>
        <p>Each site has one WAN router, a pair of multilayer switches, and three dual-homed access switches. Each access switch serves one department. The third access switch also connects the local services server.</p>
        <Screenshot
          file="topology-overview"
          title="Colombo HQ and Kandy Branch schematic"
          detail="Follow the links from the shared ISP through each site’s router, redundant multilayer switches, and departmental access switches."
          width={1062}
          height={748}
        />
        <Screenshot
          file="packet-tracer-topology"
          title="Cisco Packet Tracer logical workspace"
          detail="The full lab canvas includes both campuses, their workstations and local servers, and the simulated internet server."
          width={1355}
          height={640}
        />
        <figure className={styles.figure}>
          <div className={styles.wan}>
            <span>HQ-R1<small>Colombo edge</small></span><i aria-hidden="true">↔</i>
            <span>ISP-R1<small>Simulated WAN</small></span><i aria-hidden="true">↔</i>
            <span>BR-R1<small>Kandy edge</small></span>
          </div>
          <figcaption>Logical WAN. The internet test server at 203.0.113.10 connects to ISP-R1.</figcaption>
        </figure>
        <figure className={styles.figure}>
          <div className={styles.sitePair}>
            {[["Colombo HQ", "HQ"], ["Kandy Branch", "BR"]].map(([site, prefix]) => (
              <div className={styles.site} key={prefix}>
                <strong>{site}</strong>
                <span>{prefix}-R1</span>
                <small>↓ Separate routed uplinks to both switches ↓</small>
                <span>{prefix}-MLS1 ⇄ {prefix}-MLS2</span>
                <small>Po1 LACP between MLS peers · Each access switch trunks to both</small>
                <div className={styles.access}>
                  <span>ASW1<small>Admin</small></span><span>ASW2<small>IT</small></span><span>ASW3<small>Staff + server</small></span>
                </div>
              </div>
            ))}
          </div>
          <figcaption>Campus switching and access schematic, simplified from the Packet Tracer logical workspace.</figcaption>
        </figure>
        <DataTable title="Device inventory" columns={["Role", "Count", "Devices or assignment"]} rows={inventory} />
      </section>

      <section id="design">
        <h2>Addressing routing and high availability</h2>
        <DataTable title="VLAN and IPv4 design" columns={["VLAN", "Name", "Colombo HQ", "Kandy Branch", "Virtual gateway or purpose"]} rows={vlans} />
        <p>The user and services VLANs use /24 subnets. The table follows the site and VLAN addressing convention recorded in the test plan. VLAN 99 switch management targets include 10.1.99.2 and 10.2.99.2. The retained sources leave DHCP lease ranges, the complete routed interface allocation, and all SVI peer addresses open for configuration capture.</p>
        <div className={styles.split}>
          <div><h3>Switching and gateways</h3><p>Access uplinks carry VLANs 10, 20, 30, 40, 99, and 999. The inter-MLS Po1 trunk adds VLAN 100 and uses Fa0/23 and Fa0/24 for LACP. VLAN 999 is native. The planned STP root is MLS1 for VLANs 10, 30, 99, and 999, and MLS2 for VLANs 20 and 40, at both sites.</p><p>HSRP gives clients a stable virtual gateway during an SVI or switch failure. The failover plan treats MLS1 as preferred for VLAN 10 and MLS2 for VLAN 20. Capture group IDs, priorities, preempt, tracking, and the rest of the active/standby mapping from both peers before asserting their values.</p></div>
          <div><h3>Routing and network services</h3><p>OSPF exchanges site routes across the WAN and routed MLS uplinks. VLAN 100 gives each MLS an alternate path through its peer. Eight unique adjacencies are expected from the design. Confirm the neighbor count, interface network types, process IDs, and areas from IOS output.</p><p>HQ and branch host DHCP, DNS, and HTTP at 10.1.40.10 and 10.2.40.10. Internal DNS resolves <code>hq.enterprise.local</code> and <code>www.enterprise.local</code> to HQ and <code>branch.enterprise.local</code> to Kandy. The simulated external name <code>www.internet.test</code> resolves to 203.0.113.10 in the test plan.</p></div>
        </div>
      </section>

      <section id="security">
        <h2>Security and internet access</h2>
        <DataTable title="Intended traffic policy" columns={["Control", "Design and expected behavior"]} rows={[
          ["PAT and NAT exemption", "NAT_POLICY matches traffic for internet overload and excludes internal cross-site traffic. The expected inside-global addresses are 172.16.0.2 at HQ and 172.16.0.6 at the branch."],
          ["Staff segmentation", "STAFF_SECURITY governs traffic arriving from VLAN 30. Admin, IT, and management destinations are restricted. Permitted destinations include branch services and the simulated internet. Verify allowed DNS and deny matches on both sites."],
          ["Management SSH", "SSH_MANAGEMENT restricts access to authorized Admin and IT sources. Staff login attempts should be denied. Verify both allowed and denied cases."],
          ["Access safeguards", "The Phase 10 design covers sticky MAC and port security, DHCP snooping, Dynamic ARP Inspection, BPDU Guard, Root Guard, and unused-port parking and shutdown."],
          ["Broadcast storm control", "The user confirmed the single-threshold configuration after testing alternate syntax. Capture the running configuration and operational output to confirm the value and coverage."],
        ]} />
        <p>Check ACL order, attachment direction, and counters on both multilayer switches at each site. The Staff ACL is stateless, so return traffic can affect results when Admin initiates a test toward Staff.</p>
      </section>

      <section id="evidence">
        <h2>Test evidence and performance</h2>
        <p>These Packet Tracer captures document representative checks from the lab. The register below tracks the remaining Phase 11 validation.</p>
        <div className={styles.screenshotGrid}>
          {evidenceScreenshots.map(([file, title, detail]) => (
            <Screenshot key={file} file={file} title={title} detail={detail} width={877} height={866} />
          ))}
        </div>
        <DataTable title="Phase 11 test register" columns={["Test", "Area", "Evidence status", "Outcome or next capture"]} rows={tests.map(([id, ...row]) => [`TC-${id}`, ...row])} />
        <h3>Directly supplied CLI output</h3>
        <p>The BR-ASW3 console transcript shows the simulator rejecting the dual-threshold broadcast command and the attempted multicast command on Fa0/1–2.</p>
        <pre><code>{stormControlEvidence}</code></pre>
        <h3>Historical internet ping measurements</h3>
        <DataTable title="Ping summaries to 203.0.113.10" columns={["Metric", "First sample", "Second sample"]} rows={[
          ["Sent and received", "20 / 20", "4 / 4"], ["Packet loss", "0%", "0%"], ["Minimum RTT", "0 ms", "0 ms"], ["Maximum RTT", "10,390 ms", "15 ms"], ["Average RTT", "520 ms", "4 ms"],
        ]} />
        <p>Both samples reached the simulated server. The sample sizes differ, and the first sample contains a high maximum. The original console images and repeat measurements are pending. Packet Tracer RTT reflects the simulation, and these samples provide no throughput or failover measurements.</p>
        <div className={styles.split}>
          <EvidenceSlot title="Capture slot · Routing and redundancy">OSPF neighbors, HSRP roles, Po1 members, and before, during, and after snapshots for each failover.</EvidenceSlot>
          <EvidenceSlot title="Capture slot · Security and services">ACL counters and remaining Staff and SSH tests, DHCP snooping bindings, port security, NAT translations, and DNS and HTTP checks.</EvidenceSlot>
          <EvidenceSlot title="Capture slot · Performance and persistence">Original ping logs, comparable 100-packet samples in both directions, measured recovery, and reboot verification.</EvidenceSlot>
        </div>
      </section>

      <section id="cli">
        <h2>Cisco CLI appendix</h2>
        <p>Use these read-only checks and client probes in the Packet Tracer lab. Run the client examples from the appropriate test VLAN. For each failure test, use a backup of the lab, introduce one failure at a time, and verify restoration before the next test.</p>
        <div className={styles.commandList}>
          {cliChecks.map(([label, commands]) => <details key={label}><summary>{label}</summary><pre><code>{commands}</code></pre></details>)}
        </div>
        <p>Attach sanitized device configurations and full command outputs as captures become available. Runtime details such as HSRP priorities, OSPF process settings, ACL entries, and NAT interface roles should come from those captures.</p>
      </section>

      <section id="limitations">
        <h2>Limitations and remaining validation</h2>
        <p>The redundant switching paths protect against selected LAN failures by design. Each site still has one WAN edge router and one path to a common ISP router. A site-edge or WAN link failure can isolate the site. A second edge and independent WAN path would extend redundancy to that boundary.</p>
        <p>Packet Tracer supports a subset of IOS features. The observed storm-control rejection applies to the attempted syntax on BR-ASW3. Final acceptance requires the pending reachability, policy, failover, and persistence captures. Production performance and feature compatibility would need separate validation on the intended platforms.</p>
      </section>
    </article>
  );
}
