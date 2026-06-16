import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../lib/firebaseApp'
import { Mic, Home, Key, Music, Star, Trophy, LogOut, Clock } from 'lucide-react'
import CreateRoomModal from '../components/CreateRoomModal'
import { useRoomStore } from '../store/roomStore'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState<any>(null)
  const [showCreateRoom, setShowCreateRoom] = useState(false)
  const [joinCode, setJoinCode] = useState('')
  const { joinRoom, isJoining, error, clearError } = useRoomStore()

  const handleJoin = async () => {
    if (!joinCode.trim() || !user) return
    try {
      const roomId = await joinRoom(joinCode.trim(), user.uid)
      navigate(`/room/${roomId}`)
    } catch (_) {}
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) navigate('/sign-in')
      else setUser(u)
    })
    return () => unsub()
  }, [])

  const handleSignOut = async () => {
    await signOut(auth)
    navigate('/')
  }

if (!user) return null

return (
  <div className="min-h-screen bg-[#fffbf0]">
    {showCreateRoom && <CreateRoomModal onClose={() => setShowCreateRoom(false)} />}

      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white border-b-4 border-[#1a1a2e] shadow-[0_4px_0_#1a1a2e]">
        <span className="text-xl font-black text-[#1a1a2e] flex items-center gap-2">
        <Mic className="w-5 h-5 text-[#ff2d78]" />
        Pinoy<span className="text-[#ff2d78]">Jam</span>
        </span>
        <div className="flex items-center gap-3">
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-9 h-9 rounded-full border-2 border-[#1a1a2e]"
          />
          <span className="hidden sm:block font-bold text-sm text-[#1a1a2e]">{user.displayName}</span>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-sm font-black px-4 py-2 rounded-xl border-2 border-[#1a1a2e] bg-white hover:bg-gray-50 shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
            >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign out</span>
            </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* GREETING */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-[#1a1a2e] mb-2">
            Kamusta, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2d78] to-[#f97316]">{user.displayName?.split(' ')[0]}!</span> 👋
          </h1>
          <p className="text-[#1a1a2e]/50 text-lg">Ready na bang kumanta?</p>
        </div>

        {/* CREATE / JOIN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
         {/* Create Room */}
            <div className="bg-[#ff2d78] border-2 border-[#1a1a2e] rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_#1a1a2e] flex flex-col gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-black text-white">Create a Room</h2>
            <p className="text-white/80 leading-relaxed text-sm md:text-base">Start your own karaoke session. Share the code with your barkada and let the fun begin.</p>
            <button
                onClick={() => setShowCreateRoom(true)}
                className="mt-auto w-full flex items-center justify-center gap-2 bg-[#ffdd00] hover:bg-[#ffc800] text-[#1a1a2e] font-black text-lg py-4 rounded-xl border-2 border-[#1a1a2e] shadow-[4px_4px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[3px] hover:translate-y-[3px] transition-all">
                <Mic className="w-5 h-5" /> Gawa ng Room
            </button>
            </div>

          {/* Join Room */}
            <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-6 md:p-8 shadow-[6px_6px_0_#1a1a2e] flex flex-col gap-4">
            <div className="w-14 h-14 bg-[#ff2d78]/10 rounded-2xl flex items-center justify-center">
                <Key className="w-7 h-7 text-[#ff2d78]" />
            </div>
            <h2 className="text-2xl font-black text-[#1a1a2e]">Join a Room</h2>
            <p className="text-[#1a1a2e]/60 leading-relaxed text-sm md:text-base">Got a room code? Enter it below and jump straight into the action.</p>
           <div className="flex flex-col gap-2 mt-auto">
            {error && (
                <p className="text-[#ff2d78] text-xs font-semibold">{error}</p>
            )}
            <div className="flex gap-2">
                <input
                type="text"
                placeholder="Enter room code..."
                value={joinCode}
                onChange={(e) => { setJoinCode(e.target.value); clearError() }}
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                className="flex-1 border-2 border-[#1a1a2e] rounded-xl px-4 py-3 text-[#1a1a2e] placeholder:text-[#1a1a2e]/30 focus:outline-none focus:border-[#ff2d78] bg-[#fffbf0] font-bold transition-colors uppercase tracking-widest text-sm"
                maxLength={6}
                />
                <button
                onClick={handleJoin}
                disabled={!joinCode.trim() || isJoining}
                className="flex items-center gap-1 bg-[#ff2d78] hover:bg-[#ff0060] text-white font-black px-4 py-3 rounded-xl border-2 border-[#1a1a2e] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                >
                <Key className="w-4 h-4" /> {isJoining ? 'Joining...' : 'Join'}
                </button>
            </div>
            </div>
            </div>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
         {[
            { label: 'Songs Sung', value: '0', icon: <Music className="w-6 h-6 text-[#ff2d78]" /> },
            { label: 'Best Score', value: '—', icon: <Star className="w-6 h-6 text-[#f97316]" /> },
            { label: 'Rooms Joined', value: '0', icon: <Home className="w-6 h-6 text-[#a855f7]" /> },
            { label: 'Global Rank', value: '—', icon: <Trophy className="w-6 h-6 text-[#ffdd00]" /> },
            ].map((s, i) => (
            <div key={i} className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-4 shadow-[3px_3px_0_#1a1a2e] text-center">
                <div className="flex justify-center mb-2">{s.icon}</div>
                <div className="text-xl md:text-2xl font-black text-[#1a1a2e]">{s.value}</div>
                <div className="text-xs text-[#1a1a2e]/50 font-semibold">{s.label}</div>
            </div>
            ))}
        </div>

        {/* RECENT ROOMS */}
        <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-6 shadow-[4px_4px_0_#1a1a2e]">
        <h3 className="text-xl font-black text-[#1a1a2e] mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#ff2d78]" /> Recent Rooms
        </h3>
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <Music className="w-12 h-12 text-[#1a1a2e]/20 mb-3" />
            <p className="text-[#1a1a2e]/40 font-semibold">Wala pang rooms. Gumawa ka na!</p>
        </div>
        </div>
      </div>
    </div>
  )
}