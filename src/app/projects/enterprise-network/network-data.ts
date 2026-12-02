export const projectPath = "/projects/enterprise-network";

export const technologyStack = [
  ["Lab platform", "Cisco Packet Tracer 9.0.1, Cisco IOS CLI, Cisco routers, Catalyst multilayer and access switches, and simulated workstations and servers."],
  ["Campus switching", "VLANs, IEEE 802.1Q trunks, Spanning Tree Protocol with per-VLAN root placement, and LACP EtherChannel."],
  ["IP routing and gateway availability", "IPv4 subnetting, switched virtual interfaces (SVIs), inter-VLAN routing, HSRP virtual gateways, and OSPF over routed links and the inter-switch transit VLAN."],
  ["Network services", "DHCP addressing, DNS resolution, and HTTP on each site’s service host. NAT/PAT overload and internal traffic exemption at the site edges."],
  ["Traffic and management security", "IPv4 ACLs for Staff segmentation, source restrictions on SSH management, and dedicated management and parking VLANs."],
  ["Layer 2 security", "Sticky MAC and port security, DHCP snooping, Dynamic ARP Inspection, BPDU Guard, Root Guard, unused-port shutdown, and single-threshold broadcast storm control."],
  ["Verification", "Cisco IOS status commands, ICMP ping and RTT statistics, traceroute, DNS lookups, HTTP and SSH checks, and one-failure-at-a-time validation."],
];

export const developmentPhases = [
  ["1–8", "Core network implementation", "Topology and device setup, IPv4 addressing and VLANs, trunks and STP, EtherChannel, inter-VLAN routing and HSRP, OSPF, DHCP/DNS/HTTP, and NAT/PAT. This summary groups the early workstreams. The exact phase titles and sequence are unverified."],
  ["9", "Traffic segmentation and management access", "Staff ACL policy and SSH management restrictions. Phase 11 contains further positive and negative access checks."],
  ["10", "Layer 2 hardening", "Access-port protections, DHCP snooping, Dynamic ARP Inspection, spanning-tree safeguards, and storm control. Implementation completion was user-confirmed. Test evidence is tracked separately below."],
  ["11", "System testing and performance evaluation", "Seventeen test cases covering connectivity, services, security, failover, latency, and configuration persistence. The test register records evidence and outstanding checks."],
  ["12", "Project documentation", "Portfolio case study with topology, inventory, addressing, implementation details, CLI references, test evidence, and limitations."],
];

export const vlans = [
  ["10", "ADMIN", "10.1.10.0/24", "10.2.10.0/24", "10.1.10.1 / 10.2.10.1"],
  ["20", "IT", "10.1.20.0/24", "10.2.20.0/24", "10.1.20.1 / 10.2.20.1"],
  ["30", "STAFF", "10.1.30.0/24", "10.2.30.0/24", "10.1.30.1 / 10.2.30.1"],
  ["40", "SERVERS", "10.1.40.0/24", "10.2.40.0/24", "10.1.40.1 / 10.2.40.1"],
  ["99", "MANAGEMENT", "10.1.99.0/24", "10.2.99.0/24", "10.1.99.1 / 10.2.99.1"],
  ["100", "OSPF_TRANSIT", "172.16.1.10 (peer example)", "172.16.2.10 (peer example)", "Routed MLS transit"],
  ["998", "PARKING", "—", "—", "Unused access ports"],
  ["999", "NATIVE", "—", "—", "802.1Q native VLAN"],
];

export const inventory = [
  ["WAN and edge routers", "3", "HQ-R1, BR-R1, ISP-R1"],
  ["Multilayer switches", "4", "HQ-MLS1–2 and BR-MLS1–2"],
  ["Access switches", "6", "HQ-ASW1–3 and BR-ASW1–3. Catalyst 2960 series in the simulation."],
  ["Workstations", "12", "Six per site. Two each for Admin, IT, and Staff."],
  ["Servers", "3", "One DHCP, DNS, and HTTP server per site, plus one simulated internet server."],
];

export const tests = [
  ["01", "Physical connectivity", "Topology and router captures", "The topology is visible, and ISP-R1 and BR-R1 show routed interfaces up/up with expected CDP peers."],
  ["02", "VLANs and trunks", "Partial capture", "The Staff access switches show Staff and server VLAN assignments and connected trunks. The complete VLAN database, allowed lists, and native VLAN checks remain open."],
  ["03", "STP and EtherChannel", "Pending", "Capture root roles and Po1 in use with both LACP members bundled."],
  ["04", "DHCP", "HQ Admin lease captured", "HQ-ADMIN1 received an IPv4 lease, default gateway, and DNS server. Other client leases and access-switch bindings remain open."],
  ["05", "Inter-VLAN routing", "Pending", "Test permitted Admin-to-IT traffic at both sites and record the targets and outcomes."],
  ["06", "OSPF and cross-site routing", "Pending", "Capture neighbors, learned routes, and traceroutes in both directions."],
  ["07", "DNS and HTTP", "Pending", "Capture local, remote, and simulated internet hostname lookups and page loads."],
  ["08", "PAT and exemption", "Pending", "Verify each expected inside-global address and confirm internal traffic produces no translation."],
  ["09", "Staff ACL and SSH", "HQ Staff probes captured", "HQ-STAFF1 reached its gateway and local services server. Its Admin gateway probes returned destination unreachable. ACL counters, remaining Staff checks, and SSH tests remain open."],
  ["10", "Layer 2 safeguards", "Direct output and user confirmation", "BR-ASW3 CLI directly records two rejected storm-control commands. Single-threshold broadcast configuration was user-confirmed. Suppression and the remaining Layer 2 control results await captures."],
  ["11", "HSRP failover", "Pending", "Capture active/standby at baseline, gateway takeover, packet loss, and restored roles."],
  ["12", "EtherChannel failover", "Pending", "Verify Po1 stays up with one member down, then verify both members after restoration."],
  ["13", "Access uplink failover", "Pending", "Record the surviving forwarding trunk, DHCP renewal, and reachability."],
  ["14", "OSPF uplink failover", "Pending", "Record route changes through the inter-MLS transit and post-restoration recovery."],
  ["15", "Multilayer switch failure", "Pending", "Repeat one switch at a time and check gateway, routed path, services, and policy."],
  ["16", "Latency and packet loss", "Historical measurements", "Two earlier internet-ping summaries are available. The original outputs, repeated baselines, and recovery timings are pending."],
  ["17", "Configuration persistence", "Pending", "Compare startup state and recheck protocol and security state after rebooting a backup copy."],
];

export const cliChecks = [
  ["Device and interface inventory", "show version\nshow ip interface brief\nshow cdp neighbors\nshow interfaces status"],
  ["VLANs, STP, and LACP", "show vlan brief\nshow interfaces trunk\nshow etherchannel summary\nshow spanning-tree vlan 10\nshow spanning-tree inconsistentports"],
  ["HSRP and OSPF", "show standby brief\nshow standby\nshow ip ospf neighbor\nshow ip route ospf\nshow ip protocols"],
  ["PAT and segmentation", "show ip nat translations\nshow ip nat statistics\nshow access-lists NAT_POLICY\nshow access-lists STAFF_SECURITY\nshow access-lists SSH_MANAGEMENT\nshow ip interface vlan 30"],
  ["Access switch security", "show port-security\nshow port-security address\nshow ip dhcp snooping\nshow ip dhcp snooping binding\nshow ip arp inspection\nshow storm-control"],
  ["Client services and paths", "ipconfig /all\nping -n 20 10.2.40.10\ntracert 10.2.40.10\nping -n 20 203.0.113.10\nnslookup www.internet.test\nssh -l netadmin 10.1.99.2"],
  ["Configuration capture", "show running-config\nshow startup-config"],
];

export const stormControlEvidence = `BR-ASW3(config)#interface range fastEthernet 0/1 - 2
BR-ASW3(config-if-range)#storm-control broadcast level 5.00 3.00
                                                            ^
% Invalid input detected at '^' marker.
BR-ASW3(config-if-range)#storm-control multicast level 5.00 3.00
                                       ^
% Invalid input detected at '^' marker.`;
