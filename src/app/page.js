"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NetworkBackground from "@/components/NetworkBackground";
import {
  Cpu,
  Award,
  Zap,
  BookOpen,
  ArrowRight,
  ChevronDown,
  Server,
  HardDrive,
  Terminal,
  Activity
} from "lucide-react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const whyChooseItems = [
    {
      title: "Practical Labs",
      description: "Learn by configuring and troubleshooting real networking scenarios.",
      icon: Cpu,
    },
    {
      title: "Certification Focus",
      description: "Structured preparation for industry-recognized certifications.",
      icon: Award,
    },
    {
      title: "Industry-Relevant Skills",
      description: "Networking concepts aligned with real job requirements.",
      icon: Zap,
    },
    {
      title: "Career Guidance",
      description: "Interview preparation and career mentoring support.",
      icon: BookOpen,
    },
  ];

  const featuredPrograms = [
    {
      name: "CCNA",
      fullName: "Cisco Certified Network Associate",
      desc: "Develop foundational enterprise routing, switching, and security capabilities. Prepare for the Cisco 200-301 CCNA exam.",
      href: "/courses/ccna",
      image: "/images/course_ccna.png",
    },
    {
      name: "CCNP Enterprise",
      fullName: "Cisco Certified Network Professional",
      desc: "Advanced routing (BGP, OSPF, EIGRP), enterprise switching, VPNs, and SD-WAN architectures for experienced engineers.",
      href: "/courses/ccnp",
      image: "/images/course_ccnp.png",
    },
    {
      name: "Networking Fundamentals",
      fullName: "Introductory IT Infrastructure",
      desc: "Ideal bootcamp for absolute beginners. Master reference models, cabling, and basic IP addressing schemes from scratch.",
      href: "/courses/networking-fundamentals",
      image: "/images/course_fundamentals.png",
    },
    {
      name: "Network Security Specialist",
      fullName: "Firewalls, VPNs & Infrastructure defense",
      desc: "Configure secure firewall zones, establish IPsec tunnels, and protect local routing protocols against intrusion vectors.",
      href: "/courses/network-security",
      image: "/images/course_net_security.png",
    },
  ];

  const roadmapSteps = [
    { phase: "01", name: "Beginner", desc: "No tech background required. We lay core logical baselines." },
    { phase: "02", name: "Fundamentals", desc: "Understand OSI layers, Ethernet pins, and simple IP addressing." },
    { phase: "03", name: "CCNA Core", desc: "Configure routers, switches, OSPF routing, and VLAN subnets." },
    { phase: "04", name: "Advanced Labs", desc: "Troubleshoot multi-protocol networks and configure security parameters." },
    { phase: "05", name: "Interview Prep", desc: "Undergo mock sessions, review resumes, and receive mentorship." },
    { phase: "06", name: "Career Start", desc: "Secure employment as a certified network or systems administrator." },
  ];

  const faqItems = [
    {
      question: "Who can join the CCNA training course?",
      answer: "Our CCNA training is open to anyone aiming to enter the IT infrastructure field. While absolute beginners are welcome, we recommend starting with our Networking Fundamentals course if you have zero prior computer systems knowledge."
    },
    {
      question: "Do I need prior coding or scripting experience?",
      answer: "No coding experience is required. Cisco networking and routing commands are logical administrative configurations. Basic automation scripts are introduced at the end of the CCNA program in an accessible, step-by-step manner."
    },
    {
      question: "How long does the CCNA/CCNP training take?",
      answer: "Our CCNA training typically spans 6 to 8 weeks, while the advanced CCNP course runs for 10 to 12 weeks. Regular weekday and weekend batch slots are available to accommodate different schedules."
    },
    {
      question: "What careers can I pursue after completing CCNA?",
      answer: "Upon completing CCNA and certification preparation, you will be qualified to apply for roles such as Network Administrator, Systems Engineer, Network Support Specialist, and IT Infrastructure Associate."
    }
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1">

        {/* HERO SECTION */}
        <section className="relative min-h-[99vh] bg-gradient-to-br from-brand-navy via-slate-950 to-slate-950 text-white flex items-center pt-24 overflow-hidden border-b border-slate-900">
          <NetworkBackground />
          <div className="absolute inset-0 bg-slate-950/30" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Hero Left Content */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <span className="text-brand-cyan text-xs font-bold uppercase tracking-[0.2em] bg-brand-blue/20 px-3 py-1.5 rounded-full border border-brand-blue/30 inline-block mb-6">
                  Cisco Certification Specialists
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
                  Become a Network Engineer with Practical, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-sky">Industry-Focused</span> Training
                </h1>
                <p className="text-slate-350 text-sm sm:text-base md:text-lg max-w-xl mt-6 leading-relaxed">
                  Master networking through hands-on labs, certification-focused learning, and real-world troubleshooting experience. Learn on physical router racks in Thrissur, Kerala.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <Link
                    href="/contact?demo=true"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-brand-blue hover:bg-brand-navy text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/30"
                  >
                    Book Free Demo Class
                  </Link>
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-slate-700 hover:bg-slate-900 hover:text-white text-slate-300 text-xs font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              {/* Hero Right Visual: Blended Stock Image with Console Overlay */}
              <div className="lg:col-span-6 relative flex justify-center items-center">
                <div className="relative w-full max-w-lg aspect-4/3 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl glow-blue group">
                  <img
                    src="/images/hero_network_engineer.png"
                    alt="Network Engineer configuring router switches"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent opacity-80" />

                  {/* Overlay Terminal Box */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-slate-850 bg-slate-900/90 p-4 shadow-xl backdrop-blur-sm">
                    <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 tracking-wider">Cisco-ASA-Firewall#</span>
                    </div>

                    <div className="font-mono text-[10px] text-slate-400 space-y-1 select-none">
                      <p className="text-brand-cyan">PacketLab-Academy# configure terminal</p>
                      <p className="text-brand-cyan">PacketLab-Academy(config)# interface gigabitethernet 0/1</p>
                      <p className="text-green-400 font-bold">%LINK-5-CHANGED: Interface GigabitEthernet0/1, state: UP</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* WHY CHOOSE PACKETLAB */}
        <section className="py-20 bg-slate-50 relative">
          <div className="grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

            <div className="max-w-2xl mx-auto mb-16">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.2em]">
                Core Competencies
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-2">
                Why Choose PacketLab?
              </h2>
              <p className="text-slate-500 mt-3 text-sm sm:text-base">
                We focus strictly on the practical training requirements needed to become a network professional.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-shadow flex flex-col items-center text-center"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/5 flex items-center justify-center text-brand-blue mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-navy mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-550 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* FEATURED PROGRAMS */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.2em]">
                Enrollment Options
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mt-2">
                Featured Programs
              </h2>
              <p className="text-slate-500 mt-3 text-sm">
                Explore our specialized training curriculum designed to prepare you for global IT certifications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPrograms.map((prog, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200/50 overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-sm group"
                >
                  <div className="relative w-full aspect-video overflow-hidden border-b border-slate-200">
                    <img
                      src={prog.image}
                      alt={prog.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                  </div>

                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-brand-blue uppercase tracking-wider block mb-1">
                        {prog.fullName}
                      </span>
                      <h3 className="text-2xl font-bold text-brand-navy">
                        {prog.name}
                      </h3>
                      <p className="text-slate-650 text-sm mt-4 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200/50 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Labs Included
                      </span>
                      <Link
                        href={prog.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:underline uppercase tracking-wider"
                      >
                        Learn Program Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROADMAP SECTION */}
        <section className="py-20 bg-slate-50 border-t border-slate-100 relative">
          <div className="grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.2em]">
                Career Path
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mt-2">
                Networking Career Roadmap
              </h2>
              <p className="text-slate-500 mt-3 text-sm">
                A structured layout mapping your transition from absolute beginner to certified Network Engineer.
              </p>
            </div>

            {/* Timeline Steps layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {roadmapSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm relative group hover:border-brand-blue/30 transition-all duration-300"
                >
                  <span className="absolute top-4 right-4 text-3xl font-extrabold text-slate-100 font-mono tracking-tight select-none">
                    {step.phase}
                  </span>
                  <div className="relative z-10 flex flex-col gap-2">
                    <h4 className="font-extrabold text-lg text-brand-navy">
                      {step.name}
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mt-2">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LAB INFRASTRUCTURE */}
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Description */}
              <div className="lg:col-span-6 flex flex-col gap-4 text-left">
                <span className="text-brand-blue text-xs font-bold uppercase tracking-wider">
                  No Slides-Only Learning
                </span>
                <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
                  High-Performance Lab Infrastructure
                </h2>
                <p className="text-slate-655 text-sm leading-relaxed mt-2">
                  At PacketLab, we emphasize physical hardware training. Our classroom structures are integrated with physical Cisco switches and router devices, letting you wire and interface cables directly.
                </p>
                <p className="text-slate-650 text-sm leading-relaxed">
                  To prepare students for multi-node enterprise environments, we complement hardware racks with advanced simulations including **EVE-NG**, **GNS3**, and **Cisco Packet Tracer**. You will configure routing scenarios and resolve intentional infrastructure failures.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3">
                    <Server className="w-5 h-5 text-brand-cyan shrink-0" />
                    <span className="text-sm font-bold text-slate-800">Physical Rack Setups</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-5 h-5 text-brand-cyan shrink-0" />
                    <span className="text-sm font-bold text-slate-800">Enterprise Virtual Labs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-brand-cyan shrink-0" />
                    <span className="text-sm font-bold text-slate-800">Custom Debug Scenarios</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-brand-cyan shrink-0" />
                    <span className="text-sm font-bold text-slate-800">Packet Flow Telemetry</span>
                  </div>
                </div>
              </div>

              {/* Graphic console box with blended stock image underneath */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 p-6 min-h-[350px] flex flex-col justify-end shadow-2xl glow-blue">
                <img
                  src="/images/lab_rack_infrastructure.png"
                  alt="PacketLab network switch racks"
                  className="absolute inset-0 w-full h-full object-cover opacity-30 select-none pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

                <div className="relative z-10 space-y-3 font-mono text-[11px] text-slate-350">
                  <div className="border-b border-slate-850 pb-2 mb-2 flex items-center justify-between text-[10px] text-slate-500">
                    <span>PacketLab Terminal Console</span>
                    <span className="text-brand-cyan">Active Core Router</span>
                  </div>
                  <div>
                    <span className="text-slate-500"># Verifying routing path connectivity...</span>
                    <p className="text-white mt-1">PacketLab-Core-Router# show ip route ospf</p>
                  </div>
                  <div className="text-slate-350 bg-slate-900/80 p-3 rounded-lg border border-slate-850 leading-relaxed text-[10px]">
                    <p>O    192.168.20.0/24 [110/2] via 10.1.1.2, 00:14:22, Gigabit0/0</p>
                    <p>O    192.168.40.0/24 [110/2] via 10.2.1.2, 00:08:41, Gigabit0/1</p>
                  </div>
                  <div className="text-green-400">
                    <p>PacketLab-Core-Router# ping 192.168.40.10</p>
                    <p className="font-bold tracking-wider mt-0.5">!!!!! (Success rate 100%)</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* LEARNING APPROACH */}
        <section className="py-20 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-[0.2em]">
                Our Methodology
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-2">
                Our Learning Approach
              </h2>
              <p className="text-slate-500 mt-3 text-sm">
                A modern 5-step roadmap engineered to transform concepts into core engineering capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

              <div className="bg-white p-6 rounded-xl border border-slate-200/50">
                <span className="text-brand-cyan font-bold text-xs">Step 01</span>
                <h4 className="font-bold text-slate-850 mt-2 mb-1">Theory</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Acquire basic conceptual baselines and logical protocol designs.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/50">
                <span className="text-brand-cyan font-bold text-xs">Step 02</span>
                <h4 className="font-bold text-slate-850 mt-2 mb-1">Practical Labs</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Configure scenarios immediately on routers and switches.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/50">
                <span className="text-brand-cyan font-bold text-xs">Step 03</span>
                <h4 className="font-bold text-slate-850 mt-2 mb-1">Assignments</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Resolve intentional configuration errors to learn diagnostic tasks.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/50">
                <span className="text-brand-cyan font-bold text-xs">Step 04</span>
                <h4 className="font-bold text-slate-850 mt-2 mb-1">Certification Prep</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Solve practice tests aligned with official blueprints.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200/50">
                <span className="text-brand-cyan font-bold text-xs">Step 05</span>
                <h4 className="font-bold text-slate-850 mt-2 mb-1">Career Guidance</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Review interview scenarios and build high-quality technical profiles.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-500 mt-3 text-sm">
                Get answers to common queries regarding our networking academy and programs.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {faqItems.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-xl border border-slate-200/50 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 hover:bg-slate-100/50 transition-colors flex items-center justify-between text-left gap-4"
                  >
                    <h4 className="font-bold text-slate-850 text-sm sm:text-base">
                      {faq.question}
                    </h4>
                    <span className="text-slate-400 font-semibold shrink-0">
                      {openFaq === idx ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === idx && (
                    <div className="px-6 pb-6 bg-slate-550/5 border-t border-slate-150/10 pt-4 animate-in slide-in-from-top-1 duration-200">
                      <p className="text-slate-550 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="py-28 bg-slate-950 text-white text-center relative overflow-hidden border-t border-slate-900">
          <img
            src="/images/course_ccnp.png"
            alt="Enterprise Datacenter room background"
            className="absolute inset-0 w-full h-full object-cover opacity-100 select-none pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full filter blur-[120px] pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Start Your Networking Career Journey Today
            </h2>
            <p className="text-slate-355 max-w-xl mx-auto mt-6 text-sm sm:text-base leading-relaxed">
              Enroll in our next batch and acquire the technical competencies that network engineering employers expect.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="/contact?demo=true"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-brand-navy hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition-all hover:scale-105"
              >
                Book Free Demo Class
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-slate-700 hover:bg-slate-900 hover:text-white text-slate-300 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Inquire & Location Details
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
