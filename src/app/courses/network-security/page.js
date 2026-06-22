import CourseLayout from "@/components/CourseLayout";

export const metadata = {
  title: "Network Security Training Thrissur | Firewall & VPN Course | PacketLab",
  description: "Learn network security training in Thrissur, Kerala. Master firewall configuration, site-to-site IPsec VPNs, next-gen firewalls, and switch security protocols.",
};

const securityData = {
  title: "Network Security Specialist",
  image: "/images/course_net_security.png",
  subtitle: "Protect enterprise network boundaries. Configure industry-standard firewalls, establish secure VPN tunnels, and harden layer 2 and 3 switching infrastructure.",
  overview: [
    "Our Network Security Specialist course is a hands-on technical training program designed for network professionals who want to transition into security engineering roles.",
    "This curriculum focuses on defensive network infrastructures. You will configure and manage stateful firewalls, implement secure site-to-site IPsec VPN tunnels, deploy Clientless SSL VPNs, and harden switching environments against layer 2 vulnerability exploits. The course is deeply lab-intensive and relies on practical troubleshooting scenarios."
  ],
  duration: "6-8 Weeks (Regular / Weekend Batches)",
  format: "Physical Classroom + Lab Work / Online Guided Labs",
  skills: [
    "Stateful Firewall Configurations",
    "Access Control Policies & Rules",
    "Site-to-Site IPsec VPN Tunnels",
    "Clientless SSL VPN Deployments",
    "DHCP Snooping & Dynamic ARP Inspection",
    "AAA Authentication & TACACS+",
    "Network Address Translation (NAT) on Firewalls",
    "Intrusion Prevention System (IPS) Concepts"
  ],
  outcomes: [
    "Configure, deploy, and administer Cisco stateful firewalls.",
    "Establish secure encryption parameters and create operational IPsec VPN tunnels.",
    "Hardened local switches against MAC spoofing, rogue servers, and VLAN hopping.",
    "Implement granular Access Control Policies using Object Groups.",
    "Verify and troubleshoot firewall NAT, routing, and access rules.",
    "Analyze logs and telemetry to diagnose infrastructure security events."
  ],
  whoShouldJoin: [
    "Network Engineers specializing in security",
    "Systems Engineers looking to secure infrastructure",
    "Security Administrators",
    "Experienced professionals preparing for security exams",
    "Candidates who have completed CCNA training"
  ],
  curriculum: [
    {
      name: "Security Threats & Infrastructure Hardening",
      description: "Analyze core security vectors and protect routing planes and switches.",
      topics: [
        "Network security principles (CIA Triad, defense-in-depth)",
        "Switch port security & MAC address limits",
        "Mitigating Layer 2 attacks (DHCP rogue servers, ARP spoofing)",
        "Securing Spanning Tree Protocol (BPDU Guard)",
        "Device access hardening (SSHv2, console timeouts)"
      ]
    },
    {
      name: "Firewall Architecture & Basics",
      description: "Implement firewalls, configure physical interfaces, and set security zones.",
      topics: [
        "Stateful vs Stateless inspection mechanics",
        "Firewall interface configurations (Security Levels 0-100)",
        "Configuring routing and default paths on firewalls",
        "Configuring DHCP servers on firewalls",
        "Cisco ASA/FTD initial setups and configuration"
      ]
    },
    {
      name: "Firewall Policies & NAT",
      description: "Create granular access rules and define address translation parameters.",
      topics: [
        "Access Control Lists (ACLs) and object grouping",
        "Source and Destination NAT (Static and Dynamic)",
        "Port Address Translation (PAT) configurations",
        "Inspecting application layer protocols",
        "Troubleshooting packet drops using packet tracer diagnostics"
      ]
    },
    {
      name: "VPN Technologies (IPsec & SSL)",
      description: "Build secure tunnels for remote workers and external offices.",
      topics: [
        "IPsec framework (IKEv1 and IKEv2 negotiations)",
        "Site-to-site IPsec VPN tunnel configurations",
        "Clientless SSL VPN configuration",
        "AAA servers integration (RADIUS & TACACS+)",
        "Verifying and troubleshooting secure connections"
      ]
    }
  ],
  faqs: [
    {
      question: "Is CCNA required before joining this course?",
      answer: "We strongly recommend having completed CCNA training or possessing equivalent networking experience. You must understand routing and dynamic protocols before attempting to configure firewall rules or VPN tunnels."
    },
    {
      question: "Which firewalls will I practice on?",
      answer: "You will practice configurations using Cisco ASA firewalls and Next-Generation Firewall (NGFW) simulations, learning how to configure security rules, NAT, and telemetry logs."
    },
    {
      question: "Does this course cover ethical hacking?",
      answer: "This is a defensive security course focusing on network infrastructure hardening, firewalls, and cryptographic tunnels rather than offensive penetration testing."
    }
  ]
};

export default function SecurityPage() {
  return <CourseLayout courseData={securityData} />;
}
