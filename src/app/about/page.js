import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NetworkBackground from "@/components/NetworkBackground";
import { Cpu, Shield, Award, Zap, Compass } from "lucide-react";

export const metadata = {
  title: "About Us | PacketLab Networking Academy Kerala",
  description: "Learn about PacketLab's training philosophy. Our mission is to bridge the networking skills gap in Kerala with hands-on labs, real Cisco equipment, and structured preparation.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Hands-On Focus",
      description: "We believe networking cannot be learned from slides. Every lecture is backed by intensive configuration and debugging labs.",
      icon: Cpu,
    },
    {
      title: "Academic Integrity",
      description: "No fabricated statistics, fake placements, or false claims. We let our practical curriculum and student success speak for itself.",
      icon: Shield,
    },
    {
      title: "Structured Preparation",
      description: "Our courses are specifically aligned with global standards like Cisco CCNA & CCNP to prepare you for actual industry certificates.",
      icon: Award,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-brand-navy to-slate-950 text-white pt-32 pb-24 overflow-hidden border-b border-slate-900">
          <NetworkBackground />
          <div className="absolute inset-0 bg-slate-950/20" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-brand-cyan text-xs font-bold uppercase tracking-[0.25em] bg-brand-blue/20 px-4 py-2 rounded-full border border-brand-blue/30 inline-block mb-4">
              Our Identity
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
              Empowering IT Professionals Through Practical Education
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-350 max-w-2xl mx-auto mt-6 leading-relaxed">
              Based in Thrissur, Kerala, PacketLab specializes in hardware, routing, switching, and security training designed to build real-world network engineers.
            </p>
          </div>
        </section>

        {/* Who We Are & Our Philosophy */}
        <section className="py-20 bg-slate-50 relative">
          <div className="grid-pattern absolute inset-0 opacity-40 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-brand-blue text-sm font-bold uppercase tracking-wider">
                  Specialized Training
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-2">
                  IT Training in Thrissur, Kerala
                </h2>
                <p className="text-slate-655 mt-6 leading-relaxed">
                  PacketLab is an educational training consultancy in Thrissur, specializing in IT and networking systems. We offer structured training programs that bridge the gap between abstract academic concepts and the demands of modern data center infrastructure.
                </p>
                <p className="text-slate-650 mt-4 leading-relaxed">
                  Our core training style integrates solid theoretical lectures with rigorous, hands-on physical and simulated labs. Rather than relying on simple theoretical reading, our students design, wire, and configure networks, preparing them to tackle complex enterprise-level issues.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src="/images/course_ccnp.png"
                    alt="Enterprise Networking Datacenter"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200/50 relative">
                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                        <Compass className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-brand-navy">Our Mission</h4>
                        <p className="text-slate-500 text-sm mt-1">
                          To bridge the skills gap in the IT industry by providing top-notch training and mentorship, enabling students to become confident, career-ready professionals.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan shrink-0">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-brand-navy">Our Vision</h4>
                        <p className="text-slate-500 text-sm mt-1">
                          To build the leading specialized gateway in Kerala for Cisco and routing certifications, recognized for teaching practical troubleshooting.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Core Values */}
        <section className="py-20 bg-white border-t border-slate-100 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-widest">
                Our Creed
              </span>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mt-2">
                What Sets PacketLab Apart
              </h2>
              <p className="text-slate-500 mt-3 text-sm">
                We believe in providing training that is both useful and honest.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="bg-slate-50 p-8 rounded-2xl shadow-md border border-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-brand-navy mb-3">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-550 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
