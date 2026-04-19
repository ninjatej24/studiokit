import React, { ReactNode } from "react";
import { motion } from "motion/react";
import {
  Shirt,
  Layers3,
  Zap,
  CheckCircle2,
  Mail,
  Instagram,
  Twitter,
} from "lucide-react";

const Section = ({
  children,
  className = "",
  id = "",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) => (
  <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 ${className}`}>
    {children}
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-6 md:p-8 mix-blend-difference">
        <div className="text-xl font-black tracking-tighter uppercase italic">
          STUDIOKIT<span className="text-accent">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-60">
          <a href="#statement" className="hover:opacity-100 transition-opacity">
            Concept
          </a>
          <a href="#owners" className="hover:opacity-100 transition-opacity">
            For Studios
          </a>
          <a href="#students" className="hover:opacity-100 transition-opacity">
            For Trainers
          </a>
          <a href="#process" className="hover:opacity-100 transition-opacity">
            Process
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="relative min-h-screen flex flex-col justify-center items-start pt-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-accent/10 rounded-full blur-[120px] glow-bg pointer-events-none z-0" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-5xl"
        >
          <h1 className="text-[12vw] md:text-[8vw] font-display font-black leading-[0.85] tracking-tighter uppercase italic skew-title mb-8">
            Build A Brand <br />
            <span className="text-stroke">They Wear</span> <br />
            Beyond Class.
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-tight text-zinc-400 max-w-2xl mb-8">
            Premium custom collections and ready-to-wear essentials for studios, gyms, trainers, and wellness brands.
          </p>
          <p className="text-sm md:text-base uppercase tracking-[0.25em] text-zinc-600 font-bold">
            Custom Collections / Team Essentials / Brand Extension
          </p>
        </motion.div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <div className="w-px h-12 bg-white" />
        </div>
      </Section>

      {/* Statement */}
      <Section id="statement" className="bg-zinc-950 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-12"
          >
            Stop making merch. <br />
            <span className="text-accent">Start building identity.</span>
          </motion.h2>
          <p className="text-lg md:text-xl text-zinc-500 leading-relaxed">
            The best studios do not end when the session does. StudioKit turns fitness spaces, teams, and trainers into brands people actually want to wear.
          </p>
        </div>
      </Section>

      {/* What We Do */}
      <Section className="bg-black">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {[
            {
              title: "Custom Collections",
              desc: "Premium merch programs for studios, gyms, and wellness brands that want apparel with real identity.",
              icon: <Layers3 className="w-8 h-8 text-accent" />,
            },
            {
              title: "Team Essentials",
              desc: "Ready-to-buy pieces for trainers, instructors, staff teams, and coaches who want to look the part.",
              icon: <Shirt className="w-8 h-8 text-accent" />,
            },
            {
              title: "Done-For-You",
              desc: "Design, sourcing, production, payments, and fulfillment handled end to end so your brand stays the focus.",
              icon: <Zap className="w-8 h-8 text-accent" />,
            },
          ].map((item, i) => (
            <div key={i} className="bg-black p-12 flex flex-col gap-6 hover:bg-zinc-900 transition-colors duration-500">
              {item.icon}
              <h3 className="text-2xl font-bold uppercase tracking-tight">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* For Studio Owners */}
      <Section id="owners" className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">
              For Studio Owners
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter uppercase mb-8">
              New Revenue. <br />
              Better Brand.
            </h2>
            <div className="space-y-6 mb-12">
              {[
                "No upfront stock burden",
                "Potential revenue share model",
                "Premium merch without operational chaos",
                "Extend your brand beyond the studio walls",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <CheckCircle2 className="w-5 h-5 text-accent opacity-50 group-hover:opacity-100 transition-opacity" />
                  <span className="text-lg text-zinc-300">{text}</span>
                </div>
              ))}
            </div>
            <p className="text-zinc-500 max-w-lg leading-relaxed">
              StudioKit gives studios a way to look more premium, create stronger visual identity, and build merchandise people actually want to wear beyond the room.
            </p>
          </div>
          <div className="relative aspect-square bg-zinc-900 overflow-hidden group">
            <img
              src="images/1000099686.jpg"
              alt="Premium fitness studio environment"
              className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="text-4xl font-black italic uppercase tracking-tighter opacity-20">STUDIOKIT</div>
            </div>
          </div>
        </div>
      </Section>

      {/* For Trainers / Teams */}
      <Section id="students" className="bg-zinc-950">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative aspect-[4/5] bg-zinc-900 overflow-hidden group">
            <img
              src="images/1000099687.jpg"
              alt="Premium trainer apparel"
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-transparent" />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">
              For Trainers & Teams
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter uppercase mb-8">
              Wear The <br />
              Brand Forward.
            </h2>
            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              Ready-made essentials for coaches, instructors, managers, and front-of-house teams. Clean, elevated pieces that feel like real apparel, not throwaway uniforms.
            </p>
            <p className="text-zinc-500 leading-relaxed max-w-lg">
              This side of StudioKit is built for the people who represent the brand every day — the ones on the floor, in the class, at reception, and in front of the community.
            </p>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section id="process" className="bg-black border-t border-white/5">
        <div className="mb-24">
          <h2 className="text-4xl font-display font-bold uppercase tracking-tight">The Method</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            { step: "01", title: "Shape", desc: "We define the range around your brand, audience, and visual world." },
            { step: "02", title: "Build", desc: "From custom drops to team essentials, we create pieces worth wearing." },
            { step: "03", title: "Launch", desc: "We help put the collection in front of your members, staff, and community." },
            { step: "04", title: "Repeat", desc: "Build consistency, visibility, and brand identity beyond the session." },
          ].map((item, i) => (
            <div key={i} className="relative group">
              <div className="text-6xl font-display font-black text-white/5 group-hover:text-accent/20 transition-colors duration-500 mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-bold uppercase mb-2">{item.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              {i < 3 && <div className="hidden md:block absolute top-8 -right-6 w-12 h-px bg-white/10" />}
            </div>
          ))}
        </div>
      </Section>

      {/* Closing */}
      <Section className="relative min-h-[70vh] flex flex-col justify-center items-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 blur-[150px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-5xl"
        >
          <h2 className="text-6xl md:text-[10vw] font-display font-black uppercase italic tracking-tighter leading-none mb-8">
            The Session Ends. <br />
            <span className="text-stroke">The Brand Doesn&apos;t.</span>
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            StudioKit exists to help fitness and wellness brands become something people carry with them — not just somewhere they attend.
          </p>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-sm font-black italic uppercase tracking-tighter">
          STUDIOKIT<span className="text-accent">.</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="mailto:sahmae@theclubkit.co.uk" className="opacity-40 hover:opacity-100 transition-opacity">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        <div className="text-[10px] uppercase font-bold tracking-widest opacity-30">
          &copy; 2026 STUDIOKIT Collective. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}