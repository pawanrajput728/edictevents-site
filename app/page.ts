import Hero from '@/components/Hero';
import Features from '@/components/Features';
import EventsList from '@/components/EventsList';

export default function Home() {
  return (
    <>
      {/* 1. Hero & Navigation Shell */}
      <Hero />

      {/* 2. Core Pillars Bento Presentation Layout */}
      <Features />

      {/* 3. Global Scheduled Events List Grid */}
      <EventsList />

      {/* 4. Secondary Action / Global Conversion Footer Callout */}
      <section className="bg-obsidian py-24 px-6 border-t border-white/5 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[300px] bg-cyberCyan/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Ready to Amplify Your Digital Presence?
          </h2>
          <p className="text-mutedSilver max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
            Join thousands of startups, enterprise groups, and creative leadership teams staging interactive, seamless events on Edict.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-obsidian font-bold rounded-full hover:bg-mutedSilver transition-colors shadow-[0_4px_25px_rgba(255,255,255,0.1)]">
              Get Started Free
            </button>
            <button className="w-full sm:w-auto px-8 py-4 border border-white/10 hover:bg-white/5 text-white font-semibold rounded-full transition-colors">
              Talk to Our Solution Experts
            </button>
          </div>
        </div>
      </section>

      {/* 5. Clean Footer Credits */}
      <footer className="bg-obsidian/40 border-t border-white/5 py-8 text-center text-xs text-mutedSilver/50 tracking-wide">
        &copy; {new Date().getFullYear()} Edict Events. All rights reserved. Providing borderless digital networks.
      </footer>
    </>
  );
}