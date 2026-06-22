import CourseLayout from "@/components/CourseLayout";

export const metadata = {
  title: "CCNA Training Thrissur, Kerala | Cisco Certification prep | PacketLab",
  description: "Join PacketLab's CCNA training program in Thrissur, Kerala. Prepare for the Cisco 200-301 exam with intensive hands-on lab sessions, OSPF config, and real equipment.",
};

const ccnaData = {
  title: "Cisco CCNA (Cisco Certified Network Associate)",
  image: "/images/course_ccna.png",
  subtitle: "Build a strong career foundation in enterprise networking. Configure, secure, and troubleshoot modern corporate networks from scratch under expert guidance.",
  overview: [
    "Our CCNA (Cisco Certified Network Associate) course is a highly intensive, practical training program designed to prepare you for the official Cisco 200-301 CCNA certification exam. We focus on bridging the gap between theoretical network principles and practical engineer tasks.",
    "During this course, you will configure routers and switches, implement subnetting, establish VLAN connectivity, optimize IP routing protocols, and secure networks using access control lists. The program emphasizes real-world scenario troubleshooting to make you workplace-ready."
  ],
  duration: "6-8 Weeks (Regular / Weekend Batches)",
  format: "Physical Classroom + Lab Work / Online Guided Labs",
  skills: [
    "VLSM & IPv4 Subnetting",
    "IPv6 Global Unicast Addressing",
    "Cisco IOS Command Line Interface",
    "VLANs, Trunking, & Inter-VLAN Routing",
    "Spanning Tree Protocol (STP)",
    "OSPFv2 Routing Protocol",
    "Access Control Lists (ACLs)",
    "Network Address Translation (NAT)"
  ],
  outcomes: [
    "Configure, verify, and troubleshoot Cisco switches and routers.",
    "Design and implement scalable subnets for enterprise environments.",
    "Resolve connectivity issues related to static and dynamic OSPF routing.",
    "Secure device administration interfaces and switch access ports.",
    "Verify IP services including DHCP, NAT, and NTP.",
    "Understand the basic concepts of software-defined networking (SDN) and automation."
  ],
  whoShouldJoin: [
    "Aspiring Network Engineers",
    "IT Support & Desktop Technicians",
    "System Administrators",
    "College Graduates seeking technical careers",
    "Candidates preparing for Cisco 200-301 Exam"
  ],
  curriculum: [
    {
      name: "Network Fundamentals",
      description: "Understand basic physical infrastructure, cabling standards, and primary protocols.",
      topics: [
        "Network topologies (Spine-Leaf, 3-Tier)",
        "Physical cabling and interfaces",
        "TCP vs UDP transport layers",
        "IPv4 addressing and VLSM subnetting",
        "Introduction to IPv6 concepts"
      ]
    },
    {
      name: "Network Access & Switch Configuration",
      description: "Learn layer 2 technologies, loop prevention, and administrative routing.",
      topics: [
        "Cisco IOS navigation and basic config",
        "VLAN creation and trunking configurations",
        "Inter-VLAN routing (Router-on-a-Stick)",
        "Spanning Tree Protocol (STP & RSTP)",
        "EtherChannel (LACP) configurations"
      ]
    },
    {
      name: "IP Connectivity (Routing)",
      description: "Implement routing protocols and ensure correct packet forwarding path selections.",
      topics: [
        "Routing table mechanisms",
        "Static and default routing configurations",
        "OSPFv2 dynamic routing (Single-area)",
        "Metric calculation and path selection",
        "Troubleshooting routing issues"
      ]
    },
    {
      name: "IP Services & Security Fundamentals",
      description: "Enable necessary support services and secure network boundaries.",
      topics: [
        "NAT/PAT configurations",
        "NTP, DHCP, and DNS configuration",
        "Access Control Lists (Standard & Extended)",
        "Switch port security mechanisms",
        "Device access hardening (SSH & Console)"
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need prior networking experience to join CCNA?",
      answer: "No. The CCNA program starts with fundamental concepts. A basic familiarity with operating computers is sufficient; we cover routing, IP subnetting, and switching from the ground up."
    },
    {
      question: "Will I get to work on real Cisco routers and switches?",
      answer: "Yes, our training center in Thrissur is equipped with real Cisco devices. You will perform actual configuration and wiring exercises, supplemented by detailed simulations using GNS3, EVE-NG, and Packet Tracer."
    },
    {
      question: "How does the CCNA certification exam work?",
      answer: "The CCNA (200-301) exam is a single computer-based exam consisting of multiple choice and hands-on configuration questions. The certificate is globally recognized. We offer practice tests to help you prepare."
    }
  ]
};

export default function CcnaPage() {
  return <CourseLayout courseData={ccnaData} />;
}
