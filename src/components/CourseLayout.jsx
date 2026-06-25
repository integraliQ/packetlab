"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import NetworkBackground from "./NetworkBackground";
import { CheckCircle2, ChevronRight, HelpCircle, GraduationCap, Cpu, Layers } from "lucide-react";

export default function CourseLayout({ courseData }) {
  const [activeModule, setActiveModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const {
    title,
    subtitle,
    overview,
    duration,
    format,
    skills,
    outcomes,
    whoShouldJoin,
    curriculum,
    faqs,
    image, // Read visual asset path
  } = courseData;

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        
        {/* Course Hero Section */}
        <section className="relative bg-gradient-to-b from-brand-navy to-slate-950 text-white pt-32 pb-20 overflow-hidden">
          <NetworkBackground />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Hero Text */}
              <div className="lg:col-span-8">
                <span className="text-brand-cyan text-xs font-bold uppercase tracking-widest bg-brand-blue/20 px-3 py-1 rounded-full border border-brand-blue/30 inline-block mb-3">
                  Professional Certification Preparation
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                  {title}
                </h1>
                <p className="text-slate-350 text-sm sm:text-base md:text-lg max-w-2xl mt-4 leading-relaxed">
                  {subtitle}
                </p>
                
                {/* Course Metadata badges */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold">
                    <span className="text-brand-cyan">Duration:</span>
                    <span>{duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold">
                    <span className="text-brand-cyan">Learning Mode:</span>
                    <span>{format}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold">
                    <span className="text-brand-cyan">Focus:</span>
                    <span>100% Practical Labs</span>
                  </div>
                </div>
              </div>

              {/* Sidebar Quick Action Card with Image */}
              <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-200/50 text-slate-900">
                
                {/* Course Image */}
                {image && (
                  <div className="w-full aspect-video rounded-xl overflow-hidden mb-5 border border-slate-200/50 shadow-sm">
                    <img
                      src={image}
                      alt={title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <h3 className="font-bold text-lg text-brand-navy mb-2">
                  Interested in Enrolling?
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  Get details about scheduling, fee structures, and batch start dates for the next physical or online batch.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href={`/contact?course=${encodeURIComponent(title)}&demo=true`}
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-brand-blue hover:bg-brand-navy text-white text-xs font-bold uppercase tracking-wider transition-colors text-center shadow-lg shadow-brand-blue/10"
                  >
                    Book Free Demo Class
                  </Link>
                  <a
                    href={`https://wa.me/919656250000?text=${encodeURIComponent(`Hi PacketLab, I want to query syllabus and fees for the ${title} program.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold uppercase tracking-wider transition-colors text-center"
                  >
                    Inquire on WhatsApp
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Course Overview & Skills Section */}
        <section className="py-16 bg-white relative border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Overview (7 cols) */}
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold text-brand-navy mb-4 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-brand-blue" />
                  Program Overview
                </h2>
                <div className="text-slate-650 text-sm sm:text-base leading-relaxed flex flex-col gap-4">
                  {overview.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Who Should Join Box */}
                <div className="mt-8 bg-slate-50 p-6 rounded-2xl border border-slate-200/50">
                  <h4 className="font-bold text-brand-navy mb-4">Who Should Join this Course?</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {whoShouldJoin.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-650">
                        <ChevronRight className="w-4.5 h-4.5 text-brand-cyan shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skills Grid (5 cols) */}
              <div className="lg:col-span-5 bg-slate-50 p-8 rounded-2xl border border-slate-250/10">
                <h3 className="text-xl font-bold text-brand-navy mb-6 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-brand-cyan" />
                  Skills You'll Master
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {skills.map((skill, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/50 flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan shrink-0" />
                      <span className="text-sm font-bold text-slate-800">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Learning Outcomes Timeline */}
        <section className="py-16 bg-slate-50 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-brand-navy tracking-tight">
                Practical Learning Outcomes
              </h2>
              <p className="text-slate-500 mt-2 text-sm">
                Real engineering capabilities you will acquire by completing this syllabus.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outcomes.map((outcome, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-slate-200/50 flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                  <p className="text-sm text-slate-650 leading-relaxed font-semibold">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Curriculum Section */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-navy mb-8 flex items-center gap-2 justify-center">
              <Layers className="w-6 h-6 text-brand-blue" />
              Syllabus & Module Overview
            </h2>

            <div className="flex flex-col gap-4">
              {curriculum.map((mod, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveModule(activeModule === idx ? null : idx)}
                    className="w-full px-6 py-5 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between text-left"
                  >
                    <div>
                      <span className="text-xs font-bold text-brand-blue tracking-wider uppercase block">
                        Module {idx + 1}
                      </span>
                      <h4 className="font-bold text-slate-850 mt-1">
                        {mod.name}
                      </h4>
                    </div>
                    <span className="text-slate-400 font-semibold text-lg">
                      {activeModule === idx ? "−" : "+"}
                    </span>
                  </button>

                  {activeModule === idx && (
                    <div className="px-6 py-5 bg-white border-t border-slate-100 animate-in slide-in-from-top-1 duration-200">
                      <p className="text-xs sm:text-sm text-slate-500 italic mb-4 leading-relaxed">
                        {mod.description}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-4 list-disc text-slate-650 font-semibold">
                        {mod.topics.map((topic, tIdx) => (
                          <li key={tIdx} className="text-xs sm:text-sm">
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Accordion */}
        <section className="py-16 bg-slate-50 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-navy mb-8 flex items-center gap-2 justify-center">
              <HelpCircle className="w-6 h-6 text-brand-cyan" />
              Course FAQs
            </h2>

            <div className="flex flex-col gap-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-sm border border-slate-200/50 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 hover:bg-slate-550/10 transition-colors flex items-center justify-between text-left gap-4"
                  >
                    <h4 className="font-bold text-slate-855 text-sm sm:text-base">
                      {faq.question}
                    </h4>
                    <span className="text-slate-400 font-semibold shrink-0">
                      {openFaq === idx ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === idx && (
                    <div className="px-6 pb-6 bg-white border-t border-slate-50 pt-4 animate-in slide-in-from-top-1 duration-200">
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

        {/* Course Specific CTA */}
        <section className="py-20 bg-brand-navy text-white text-center relative overflow-hidden border-t border-slate-900">
          <div className="grid-pattern absolute inset-0 opacity-10" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Practice on Actual Network Racks?
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
              Don't compromise your career with slides-only learning. Reserve a slot in our next practical batch.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href={`/contact?course=${encodeURIComponent(title)}&demo=true`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-brand-navy hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition-all hover:scale-105"
              >
                Book Free Demo Class
              </Link>
              <a
                href={`https://wa.me/917994142226?text=${encodeURIComponent(`Hi PacketLab, I want to book a free demo for the ${title} course.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand-cyan text-white hover:bg-opacity-90 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
