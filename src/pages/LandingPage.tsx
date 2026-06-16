import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'

const songs = [
  { title: "Ikaw", artist: "Yeng Constantino", score: 98 },
  { title: "Kahit Maputi Na Ang Buhok Ko", artist: "Rey Valera", score: 95 },
  { title: "Paraluman", artist: "Adie", score: 91 },
  { title: "Sana", artist: "I Belong to the Zoo", score: 87 },
  { title: "Pare Ko", artist: "Eraserheads", score: 99 },
];

const players = [
  { name: "KuyaMike", score: 9820, avatar: "🎤" },
  { name: "AteBeth", score: 9650, avatar: "🎵" },
  { name: "JuanK", score: 9410, avatar: "🎶" },
  { name: "LolaBasing", score: 9200, avatar: "🎼" },
  { name: "BossRody", score: 8990, avatar: "🎹" },
];

const features = [
  {
    icon: "🏠",
    title: "Create a Room",
    desc: "Host your own karaoke session. Share the code, let the friends pile in.",
  },
  {
    icon: "🎶",
    title: "Queue Your Hits",
    desc: "Pick from thousands of OPM and international tracks. No remote wars.",
  },
  {
    icon: "⭐",
    title: "Get Scored",
    desc: "Real-time pitch scoring. Every note counts — no autotune here, lodi.",
  },
  {
    icon: "🏆",
    title: "Climb the Ranks",
    desc: "Weekly leaderboards. Defend your crown or watch someone else take it.",
  },
];

export default function LandingPage() {
    const navigate = useNavigate();
    const [activeSong, setActiveSong] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSong((prev) => (prev + 1) % songs.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#fffbf0] text-[#1a1a2e] font-sans overflow-x-hidden">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b-4 border-[#1a1a2e] shadow-[0_4px_0_#1a1a2e]">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎤</span>
          <span className="text-xl font-black tracking-tight text-[#1a1a2e]">
            Pinoy<span className="text-[#ff2d78]">Jam</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#1a1a2e]/60">
          <a href="#features" className="hover:text-[#1a1a2e] transition-colors font-semibold">Features</a>
          <a href="#how" className="hover:text-[#1a1a2e] transition-colors font-semibold">How it works</a>
          <a href="#leaderboard" className="hover:text-[#1a1a2e] transition-colors font-semibold">Leaderboard</a>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => navigate('/sign-in')} className="text-sm text-[#1a1a2e]/70 hover:text-[#1a1a2e] transition-colors px-4 py-2 font-semibold">
            Sign in
            </button>
          <button className="text-sm font-black bg-[#ffdd00] hover:bg-[#ffc800] text-[#1a1a2e] transition-all px-5 py-2 rounded-xl border-2 border-[#1a1a2e] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px]">
            ✏️ Join for free
          </button>
        </div>
        <button
          className="md:hidden text-[#1a1a2e]/70 hover:text-[#1a1a2e] text-xl font-black"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#fffbf0]/97 flex flex-col items-center justify-center gap-8 text-xl font-bold text-[#1a1a2e]">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#leaderboard" onClick={() => setMenuOpen(false)}>Leaderboard</a>
          <button className="bg-[#ffdd00] text-[#1a1a2e] font-black px-8 py-3 rounded-xl border-2 border-[#1a1a2e] shadow-[3px_3px_0_#1a1a2e] text-base">
            ✏️ Join for free
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
        {/* glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff6eb4]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#ffe066]/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/3 w-60 h-60 bg-[#4ade80]/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-[#1a1a2e] rounded-full px-4 py-1.5 text-sm text-[#1a1a2e]/70 mb-6 shadow-[2px_2px_0_#1a1a2e]">
            <span className="w-2 h-2 rounded-full bg-[#ff2d78] animate-pulse" />
            3,241 rooms open right now
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6 text-[#1a1a2e]">
            Kumanta ka na,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d78] to-[#f97316]">
              lodi.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#1a1a2e]/60 max-w-xl mx-auto mb-10 leading-relaxed">
            Online Filipino karaoke with your barkada. Create a room, queue your
            favorites, get scored, and see who reigns supreme.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="w-full sm:w-auto bg-[#ff2d78] hover:bg-[#ff0060] text-white transition-all font-black text-lg px-8 py-4 rounded-2xl border-2 border-[#1a1a2e] shadow-[5px_5px_0_#1a1a2e] hover:shadow-[2px_2px_0_#1a1a2e] hover:translate-x-[3px] hover:translate-y-[3px]">
              🎤 Gawa ng Room
            </button>
            <button className="w-full sm:w-auto bg-white border-2 border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#f0f0f0] transition-all font-black text-lg px-8 py-4 rounded-2xl shadow-[5px_5px_0_#1a1a2e] hover:shadow-[2px_2px_0_#1a1a2e] hover:translate-x-[3px] hover:translate-y-[3px]">
              🔑 Join with Code
            </button>
          </div>

          {/* floating song queue card */}
          <div className="relative mx-auto max-w-sm">
            <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-4 shadow-[6px_6px_0_#1a1a2e]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-[#1a1a2e]/50 font-semibold uppercase tracking-widest">Now Playing</span>
                <span className="text-xs text-[#ff2d78] font-black">● LIVE</span>
              </div>
              {songs.map((song, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2 rounded-xl transition-all duration-500 ${
                    i === activeSong ? "bg-[#ff2d78]/10 border-2 border-[#ff2d78]" : "opacity-40"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black border border-[#1a1a2e]/20 ${
                    i === activeSong ? "bg-[#ff2d78] text-white border-[#ff2d78]" : "bg-[#f0f0f0] text-[#1a1a2e]"
                  }`}>
                    {i === activeSong ? "♪" : i + 1}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold leading-none mb-0.5 text-[#1a1a2e]">{song.title}</p>
                    <p className="text-xs text-[#1a1a2e]/50">{song.artist}</p>
                  </div>
                  {i === activeSong && (
                    <span className="text-xs font-black text-[#ff2d78]">{song.score}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#ff2d78] text-sm font-bold uppercase tracking-widest text-center mb-4">Features</p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-[#1a1a2e]">
            Everything your barkada needs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-white border-2 border-[#1a1a2e] hover:border-[#ff2d78] transition-all rounded-2xl p-6 shadow-[4px_4px_0_#1a1a2e] hover:shadow-[4px_4px_0_#ff2d78]"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-black mb-2 text-[#1a1a2e]">{f.title}</h3>
                <p className="text-[#1a1a2e]/60 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 px-6 bg-gradient-to-b from-transparent to-[#ff2d78]/5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#ff2d78] text-sm font-bold uppercase tracking-widest mb-4">How it works</p>
          <h2 className="text-4xl md:text-5xl font-black mb-16 text-[#1a1a2e]">Simple lang, pre.</h2>
          <div className="flex flex-col gap-6 text-left">
            {[
              ["Create or join a room", "Host a session and share your room code with your crew, or enter one to hop in."],
              ["Pick your song", "Browse thousands of OPM and international tracks. Add to the queue, tama na."],
              ["Sing and get scored", "Perform live while the system tracks your pitch and timing in real time."],
              ["See the rankings", "After each song, scores update. The leaderboard doesn't lie."],
            ].map(([title, desc], i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="shrink-0 w-10 h-10 rounded-full bg-[#ffdd00] border-2 border-[#1a1a2e] flex items-center justify-center text-[#1a1a2e] font-black text-sm shadow-[2px_2px_0_#1a1a2e]">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1 text-[#1a1a2e]">{title}</h3>
                  <p className="text-[#1a1a2e]/60">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERBOARD */}
      <section id="leaderboard" className="py-24 px-6">
        <div className="max-w-lg mx-auto">
          <p className="text-[#ff2d78] text-sm font-bold uppercase tracking-widest text-center mb-4">Leaderboard</p>
          <h2 className="text-4xl font-black text-center mb-12 text-[#1a1a2e]">Top singers this week</h2>
          <div className="flex flex-col gap-3">
            {players.map((p, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all shadow-[3px_3px_0_#1a1a2e] ${
                  i === 0
                    ? "bg-[#fff0f5] border-[#ff2d78]"
                    : "bg-white border-[#1a1a2e]"
                }`}
              >
                <span className={`text-sm font-black w-5 text-center ${
                  i === 0 ? "text-[#ff2d78]" : "text-[#1a1a2e]/30"
                }`}>
                  {i === 0 ? "👑" : i + 1}
                </span>
                <span className="text-2xl">{p.avatar}</span>
                <span className="flex-1 font-bold text-[#1a1a2e]">{p.name}</span>
                <span className={`text-sm font-black tabular-nums ${
                  i === 0 ? "text-[#ff2d78]" : "text-[#1a1a2e]/50"
                }`}>
                  {p.score.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#ff2d78]/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight text-[#1a1a2e]">
            Ready na ba?<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d78] to-[#f97316]">
              Sumali na.
            </span>
          </h2>
          <p className="text-[#1a1a2e]/60 text-lg mb-10">
            Free to use. No downloads. Just you, your barkada, and your go-to songs.
          </p>
          <button className="bg-[#ff2d78] hover:bg-[#ff0060] text-white transition-all font-black text-xl px-10 py-5 rounded-2xl border-2 border-[#1a1a2e] shadow-[6px_6px_0_#1a1a2e] hover:shadow-[2px_2px_0_#1a1a2e] hover:translate-x-[4px] hover:translate-y-[4px]">
            🎤 Gawa ng Room
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-2 border-[#1a1a2e]/10 py-8 px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[#1a1a2e]/40 text-sm bg-white">
        <div className="flex items-center gap-2">
          <span>🎤</span>
          <span className="font-black text-[#1a1a2e]/60">
            Pinoy<span className="text-[#ff2d78]">Jam</span>
          </span>
        </div>
        <p>© 2026 PinoyJam. Made with 🎵 in the Philippines.</p>
      </footer>
    </div>
  );
}