import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck, Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const programLinks = [
    { name: "CCNA Training", href: "/courses/ccna" },
    { name: "CCNP Enterprise", href: "/courses/ccnp" },
    { name: "Networking Fundamentals", href: "/courses/networking-fundamentals" },
    { name: "Network Security", href: "/courses/network-security" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Academy", href: "/about" },
    { name: "Contact & Location", href: "/contact" },
    { name: "Book Demo Class", href: "/contact?demo=true" },
  ];

  const socials = [
    { name: "Facebook", href: "https://www.facebook.com/packet.lab.2025", icon: Facebook },
    { name: "Instagram", href: "https://www.instagram.com/packet_lab_/", icon: Instagram },
    /* { name: "LinkedIn", href: "https://www.linkedin.com/company/packet-lab", icon: Linkedin }, */
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 relative overflow-hidden z-10">

      {/* Background radial glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand & Mission column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center">
                <img src="/images/logo.png" alt="Logo" className="w-9 h-9 rounded-lg object-cover" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Packet<span className="text-brand-cyan">Lab</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mt-2">
              Specialized networking academy offering hands-on, hardware-focused certification preparation and practical troubleshooting training in Kerala.
            </p>
            <div className="flex items-center gap-2 mt-2 text-xs font-semibold bg-slate-900/60 w-fit px-3 py-1.5 rounded-lg border border-slate-800 text-brand-cyan">
              <ShieldCheck className="w-4 h-4" />
              <span>Cisco Certification & Practical Labs</span>
            </div>
          </div>

          {/* Programs Column */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-5">
              Academy Programs
            </h4>
            <ul className="flex flex-col gap-3">
              {programLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-cyan text-xs">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-5">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed text-slate-355">
                  7th Floor, Capital City, Korappath Ln, Round North, Thrissur, Kerala
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-cyan shrink-0" />
                <a href="tel:9656250000" className="text-sm hover:text-white transition-colors">
                  965 625 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-cyan shrink-0" />
                <a href="mailto:mail@packetlab.in" className="text-sm hover:text-white transition-colors">
                  mail@packetlab.in
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} PacketLab Academy. All rights reserved. Registered educational consultancy.
          </p>

          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-brand-blue border border-slate-800 hover:border-brand-blue flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                  aria-label={social.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </footer>
  );
}
