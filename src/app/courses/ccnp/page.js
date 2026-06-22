import CourseLayout from "@/components/CourseLayout";

export const metadata = {
  title: "CCNP Training Thrissur, Kerala | Cisco Enterprise Certification | PacketLab",
  description: "Advanced CCNP Enterprise training in Thrissur, Kerala. Master enterprise routing (BGP, EIGRP, OSPF), SD-WAN, and advanced switching with intensive troubleshooting labs.",
};

const ccnpData = {
  title: "Cisco CCNP Enterprise",
  image: "/images/course_ccnp.png",
  subtitle: "Master enterprise routing, switching, virtualization, and automation. Build the skills to engineer and troubleshoot complex corporate networking infrastructures.",
  overview: [
    "Our CCNP (Cisco Certified Network Professional) Enterprise course is designed for professional network engineers and administrators seeking to elevate their routing, switching, and virtualization expertise to the enterprise level.",
    "This course focuses deeply on advanced IPv4/IPv6 routing (OSPF, EIGRP, BGP), enterprise switching architectures, VPN technologies, Cisco SD-WAN concepts, and infrastructure security. Our lab-intensive approach ensures you gain the hands-on troubleshooting capabilities required to manage large scale corporate data networks."
  ],
  duration: "10-12 Weeks (Regular / Weekend Batches)",
  format: "Physical Classroom + Lab Work / Online Guided Labs",
  skills: [
    "Border Gateway Protocol (BGP)",
    "OSPF Multi-Area Routing",
    "EIGRP Routing Protocols",
    "Advanced Switch Security (DHCP Snooping, DAI)",
    "HSRP & VRRP Gateway Redundancy",
    "Cisco SD-WAN Architecture",
    "IPsec VPNs & GRE Tunnels",
    "Network Automation (REST APIs)"
  ],
  outcomes: [
    "Implement and troubleshoot multi-protocol routing infrastructures with BGP, OSPF, and EIGRP.",
    "Configure high availability and gateway redundancy protocols in enterprise networks.",
    "Secure switch networks against MAC flooding, DHCP rogue servers, and IP spoofing.",
    "Configure site-to-site IPsec VPNs and GRE tunnels for secure site connectivity.",
    "Understand SD-WAN and SD-Access architectures for software-defined networks.",
    "Understand how to interact with Cisco DNA Center and network devices using REST APIs and Python scripts."
  ],
  whoShouldJoin: [
    "Network Administrators seeking promotion",
    "Systems Engineers with CCNA-level background",
    "IT Support Staff ready for advanced roles",
    "Infrastructure Architects",
    "Candidates preparing for CCNP ENCOR (350-401) Exam"
  ],
  curriculum: [
    {
      name: "Enterprise Architecture & Redundancy",
      description: "Learn high-availability designs, virtualization, and local gateway redundancy protocols.",
      topics: [
        "Enterprise network design concepts (2-Tier & 3-Tier)",
        "First Hop Redundancy Protocols (HSRP, VRRP)",
        "Device virtualization (VRF, VLAN trunks)",
        "High availability features (SSO, NSF)",
        "Layer 2 Spanning Tree optimization (MSTP)"
      ]
    },
    {
      name: "Advanced Routing (OSPF, EIGRP, BGP)",
      description: "Deep dive into multi-protocol routing environments and route filtering.",
      topics: [
        "OSPF Multi-Area routing and LSA types",
        "EIGRP routing mechanisms and configuration",
        "EBGP and IBGP routing configuration",
        "Route redistribution, maps, and prefix filtering",
        "Policy-Based Routing (PBR)"
      ]
    },
    {
      name: "VPNs, Security, & Services",
      description: "Implement secure overlays and verify network management telemetry.",
      topics: [
        "GRE tunnel and IPsec VPN configurations",
        "AAA (RADIUS & TACACS+) server integration",
        "Layer 2 Security features (DHCP Snooping, Dynamic ARP Inspection)",
        "Telemetry configuration (NetFlow, Syslog, SNMPv3)",
        "Quality of Service (QoS) classification and queueing"
      ]
    },
    {
      name: "SD-WAN & Network Automation",
      description: "Transition to software-defined architectures and automated script APIs.",
      topics: [
        "Cisco SD-WAN controllers (vManage, vSmart, vBond)",
        "REST API requests using Python and Postman",
        "Data formatting using JSON and XML schemas",
        "Automation with Ansible and Chef templates",
        "Cisco DNA Center configuration basics"
      ]
    }
  ],
  faqs: [
    {
      question: "Are there prerequisites for joining the CCNP course?",
      answer: "While Cisco does not enforce formal prerequisites for taking the CCNP Enterprise exams, the curriculum assumes you possess a solid CCNA-level understanding of routing, switching, and IP addressing."
    },
    {
      question: "Which Cisco exams does this course prepare me for?",
      answer: "Our curriculum is aligned with the CCNP Enterprise Core (ENCOR 350-401) exam blueprint. It also covers the core routing and services topics for the CCNP concentration exam: Advanced Routing and Services (ENARSI 300-410)."
    },
    {
      question: "How do the practical labs work for CCNP Enterprise?",
      answer: "CCNP labs are highly complex. You will configure and troubleshoot multi-protocol topologies using virtualized enterprise network environments (EVE-NG / GNS3) as well as our physical Cisco switch hardware racks."
    }
  ]
};

export default function CcnpPage() {
  return <CourseLayout courseData={ccnpData} />;
}
