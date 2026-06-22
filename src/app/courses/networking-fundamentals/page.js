import CourseLayout from "@/components/CourseLayout";

export const metadata = {
  title: "Networking Fundamentals Training Thrissur | IT Basics Course | PacketLab",
  description: "Learn networking basics from scratch in Thrissur, Kerala. Understand IP addressing, OSI model layers, router configurations, and essential IT infrastructure.",
};

const fundamentalsData = {
  title: "Networking Fundamentals",
  image: "/images/course_fundamentals.png",
  subtitle: "Start your IT career here. Understand how data moves across the internet and acquire the foundational concepts needed for advanced certifications.",
  overview: [
    "Our Networking Fundamentals course is designed specifically for beginners, career changers, and students who want a clear, jargon-free introduction to computer networks.",
    "This training focuses on the foundational building blocks: how devices connect, how data packets are encapsulated, how routing differs from switching, and how IP addressing functions. By completing this program, you will develop the solid baseline knowledge required to successfully tackle the Cisco CCNA curriculum."
  ],
  duration: "3-4 Weeks (Regular / Weekend Batches)",
  format: "Physical Classroom + Hands-on Lab Work / Online Guided Labs",
  skills: [
    "OSI & TCP/IP Layer Structure",
    "IPv4 Class & Addressing Schemes",
    "Ethernet Cabling Standards (T568A/T568B)",
    "Switching & Forwarding Basics",
    "Routing Concepts & Gateways",
    "Wi-Fi Standards & Protocols",
    "Network Diagnostic Utilities (ping, tracert)",
    "Basic Network Security Concepts"
  ],
  outcomes: [
    "Identify and describe key network devices (Hubs, Switches, Routers, Firewalls).",
    "Understand packet encapsulation and the role of MAC vs IP addresses.",
    "Configure basic IP configurations on client workstations.",
    "Set up simple LAN layouts for home or small office environments.",
    "Diagnose common connection drops using Ping, Traceroute, and IP config.",
    "Install, wire, and configure network client adapters."
  ],
  whoShouldJoin: [
    "IT Career Switchers",
    "Absolute Beginners in Technology",
    "Computer Science and BCA Students",
    "System Administrators looking for a refresher",
    "Anyone preparing to join the CCNA program"
  ],
  curriculum: [
    {
      name: "Introduction to Networking & Devices",
      description: "Learn what a network is, LAN vs WAN, and the primary hardware involved.",
      topics: [
        "Network topologies (Bus, Star, Mesh)",
        "End devices vs Network intermediaries",
        "Role of Hubs, Switches, Routers, and Firewalls",
        "Client-Server and Peer-to-Peer structures",
        "Physical interfaces (RJ45, fiber optic connectors)"
      ]
    },
    {
      name: "Reference Models & Encapsulation",
      description: "Understand the structural layers that govern network protocol communication.",
      topics: [
        "The 7-Layer OSI Reference Model",
        "The 4-Layer TCP/IP Reference Model",
        "Data encapsulation and decapsulation flows",
        "Headers, segments, packets, and frames",
        "Protocol standards (IEEE, IETF)"
      ]
    },
    {
      name: "IP Addressing & Basics",
      description: "Deconstruct IP addresses, network/host boundaries, and gateway routing.",
      topics: [
        "Structure of IPv4 addresses",
        "IP address classes (Class A, B, C)",
        "Role of Subnet Masks and Default Gateways",
        "Public vs Private IP addresses",
        "Overview of DNS and DHCP client configurations"
      ]
    },
    {
      name: "Wireless & Diagnostics",
      description: "Configure wireless routers and apply basic utilities to debug connectivity.",
      topics: [
        "Wi-Fi standard frequencies (2.4GHz & 5GHz)",
        "SSID, WPA2, and security authentication",
        "Using Ping and Traceroute (Tracert) diagnostics",
        "Diagnosing local adapter properties (IPconfig)",
        "Common connection troubleshooting scenarios"
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need any programming or advanced math background?",
      answer: "No. Networking fundamentals requires no programming and only simple basic arithmetic for IP addressing. The course is designed to be completely accessible to beginners."
    },
    {
      question: "Is this course preparation for a specific certification?",
      answer: "This course covers the core networking domains found in the CompTIA Network+ certification and serves as the optimal stepping stone for Cisco CCNA training."
    },
    {
      question: "What are the lab requirements?",
      answer: "We provide all training equipment at our Thrissur academy. You will work on real Ethernet crimping tools, check cable connections, and configure simple router endpoints."
    }
  ]
};

export default function FundamentalsPage() {
  return <CourseLayout courseData={fundamentalsData} />;
}
