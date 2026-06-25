"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, BookOpen, Shield, Cpu, Activity } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCoursesDropdownOpen, setIsCoursesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCoursesDropdownOpen(false);
  }, [pathname]);

  const courses = [
    {
      name: "CCNA",
      description: "Cisco Certified Network Associate",
      href: "/courses/ccna",
      icon: Cpu,
    },
    {
      name: "CCNP",
      description: "Cisco Certified Network Professional",
      href: "/courses/ccnp",
      icon: Activity,
    },
    {
      name: "Networking Fundamentals",
      description: "Essential networking basics",
      href: "/courses/networking-fundamentals",
      icon: BookOpen,
    },
    {
      name: "Network Security",
      description: "Firewalls, VPNs & Infrastructure defense",
      href: "/courses/network-security",
      icon: Shield,
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-white/90 backdrop-blur-md py-3 shadow-md border-b border-slate-200/50"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-blue/20">
              <img src="/images/logo.png" alt="PLLogo" className="w-10 h-10 rounded-lg object-cover" />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl leading-none tracking-tight transition-colors ${
                isScrolled 
                  ? "text-brand-navy group-hover:text-brand-blue" 
                  : "text-white group-hover:text-brand-cyan"
              }`}>
                Packet<span className={isScrolled ? "text-brand-blue" : "text-brand-cyan"}>Lab</span>
              </span>
              <span className={`text-[10px] font-semibold tracking-[0.25em] uppercase leading-none mt-1 transition-colors ${
                isScrolled ? "text-slate-500" : "text-slate-300"
              }`}>
                Networking Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-semibold tracking-wide transition-colors ${pathname === "/"
                ? (isScrolled ? "text-brand-blue" : "text-brand-cyan")
                : (isScrolled ? "text-slate-600 hover:text-brand-blue" : "text-slate-300 hover:text-brand-cyan")
                }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`text-sm font-semibold tracking-wide transition-colors ${pathname === "/about"
                ? (isScrolled ? "text-brand-blue" : "text-brand-cyan")
                : (isScrolled ? "text-slate-600 hover:text-brand-blue" : "text-slate-300 hover:text-brand-cyan")
                }`}
            >
              About Us
            </Link>

            {/* Courses Dropdown Trigger */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsCoursesDropdownOpen(true)}
                onClick={() => setIsCoursesDropdownOpen(!isCoursesDropdownOpen)}
                className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition-colors ${pathname.startsWith("/courses")
                  ? (isScrolled ? "text-brand-blue" : "text-brand-cyan")
                  : (isScrolled ? "text-slate-600 hover:text-brand-blue" : "text-slate-300 hover:text-brand-cyan")
                  }`}
              >
                Programs
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCoursesDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Programs Dropdown Card */}
              {isCoursesDropdownOpen && (
                <div
                  onMouseLeave={() => setIsCoursesDropdownOpen(false)}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-80 rounded-2xl bg-white shadow-xl border border-slate-200/50 p-4 animate-in fade-in slide-in-from-top-3 duration-250 z-50"
                >
                  <div className="grid gap-2">
                    {courses.map((course) => {
                      const Icon = course.icon;
                      return (
                        <Link
                          key={course.name}
                          href={course.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <div className="w-9 h-9 rounded-lg bg-brand-blue/5 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-800 group-hover:text-brand-blue transition-colors">
                              {course.name}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {course.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`text-sm font-semibold tracking-wide transition-colors ${pathname === "/contact"
                ? (isScrolled ? "text-brand-blue" : "text-brand-cyan")
                : (isScrolled ? "text-slate-600 hover:text-brand-blue" : "text-slate-300 hover:text-brand-cyan")
                }`}
            >
              Contact
            </Link>
          </nav>

          {/* Call to Actions & Menu button */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact?demo=true"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-blue hover:bg-brand-navy text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/20"
            >
              Book Free Demo
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled 
                  ? "text-slate-600 hover:bg-slate-100" 
                  : "text-slate-200 hover:bg-white/10"
              }`}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 border-b border-slate-200 bg-white py-6 px-4 flex flex-col gap-4 shadow-xl z-50 animate-in slide-in-from-top-5 duration-200">
          <Link
            href="/"
            className="text-base font-bold text-slate-800 px-2 py-1.5 rounded-lg hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-base font-bold text-slate-800 px-2 py-1.5 rounded-lg hover:bg-slate-50"
          >
            About Us
          </Link>

          <div className="flex flex-col gap-1 border-l-2 border-slate-200 pl-4 my-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">
              Courses
            </span>
            {courses.map((course) => (
              <Link
                key={course.name}
                href={course.href}
                className="text-sm font-semibold text-slate-600 py-1.5 px-2 rounded-lg hover:bg-slate-50"
              >
                {course.name}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="text-base font-bold text-slate-800 px-2 py-1.5 rounded-lg hover:bg-slate-50"
          >
            Contact
          </Link>

          <Link
            href="/contact?demo=true"
            className="flex items-center justify-center gap-2 w-full mt-2 py-3 rounded-xl bg-brand-blue text-white font-bold text-xs uppercase tracking-wider hover:bg-brand-navy"
          >
            Book Free Demo Class
          </Link>
        </div>
      )}
    </header>
  );
}
