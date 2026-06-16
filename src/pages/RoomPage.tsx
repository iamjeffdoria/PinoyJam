import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { db, auth } from '../lib/firebaseApp'
import { Mic, Users, Music, Copy, Check, Crown, LogOut, Play } from 'lucide-react'
import { doc, onSnapshot, collection, query, orderBy, updateDoc} from 'firebase/firestore'
import AddSongModal from '../components/AddSongModal'
import RoomPlayer from '../components/RoomPlayer'

interface Room {
  id: string
  name: string
  maxPlayers: number
  vibe: string
  isPrivate: boolean
  hostId: string
  hostName: string
  code: string
  createdAt: number
  players: string[]
  playerNames: Record<string, string>
  currentSong?: any
  playerState?: { playing: boolean; videoId: string }
}

export default function RoomPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState<Room | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [showAddSong, setShowAddSong] = useState(false)
  const [queue, setQueue] = useState<any[]>([])
  const user = auth.currentUser

useEffect(() => {
  if (!id) return
  const q = query(collection(db, 'rooms', id, 'queue'), orderBy('addedAt'))
  const unsub = onSnapshot(q, (snap) => {
    setQueue(snap.docs.map(d => ({ id: d.id, ...d.data() })))
  })
  return () => unsub()
}, [id])

useEffect(() => {
  if (!id) return
  // realtime listener — room updates instantly for all players
    const unsub = onSnapshot(doc(db, 'rooms', id), (snap) => {
      if (!snap.exists()) {
        navigate('/dashboard')
        return
      }
      setRoom({ id: snap.id, ...snap.data() } as Room)
      setLoading(false)
    })
    return () => unsub()
  }, [id])

  const copyCode = () => {
    if (!room) return
    navigator.clipboard.writeText(room.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fffbf0] flex items-center justify-center">
        <div className="text-center">
          <Mic className="w-12 h-12 text-[#ff2d78] mx-auto mb-3 animate-pulse" />
          <p className="font-black text-[#1a1a2e]">Loading room...</p>
        </div>
      </div>
    )
  }

  if (!room) return null

  const isHost = user?.uid === room.hostId

  return (
    <div className="min-h-screen bg-[#fffbf0]">

      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white border-b-4 border-[#1a1a2e] shadow-[0_4px_0_#1a1a2e]">
        <span className="text-xl font-black text-[#1a1a2e] flex items-center gap-2">
          <Mic className="w-5 h-5 text-[#ff2d78]" />
          Pinoy<span className="text-[#ff2d78]">Jam</span>
        </span>
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-sm font-black px-4 py-2 rounded-xl border-2 border-[#1a1a2e] bg-white hover:bg-gray-50 shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
        >
          <LogOut className="w-4 h-4" /> Leave Room
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-6">

        {/* ROOM HEADER */}
        <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-6 shadow-[6px_6px_0_#1a1a2e]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                {isHost && (
                  <span className="text-xs font-black bg-[#ffdd00] border-2 border-[#1a1a2e] px-2 py-0.5 rounded-lg flex items-center gap-1">
                    <Crown className="w-3 h-3" /> HOST
                  </span>
                )}
                <span className="text-xs font-black bg-[#fffbf0] border-2 border-[#1a1a2e] px-2 py-0.5 rounded-lg">
                  {room.vibe}
                </span>
              </div>
              <h1 className="text-3xl font-black text-[#1a1a2e]">{room.name}</h1>
              <p className="text-[#1a1a2e]/50 text-sm font-semibold mt-1">
                Hosted by {room.hostName}
              </p>
            </div>

            {/* Room Code */}
            <button
              onClick={copyCode}
              className="flex items-center gap-3 bg-[#fffbf0] border-2 border-[#1a1a2e] rounded-2xl px-5 py-3 shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all group"
            >
              <div>
                <p className="text-xs font-black text-[#1a1a2e]/40 text-left">ROOM CODE</p>
                <p className="text-2xl font-black text-[#ff2d78] tracking-widest">{room.code}</p>
              </div>
              {copied
                ? <Check className="w-5 h-5 text-green-500 shrink-0" />
                : <Copy className="w-5 h-5 text-[#1a1a2e]/30 group-hover:text-[#1a1a2e] shrink-0 transition-colors" />
              }
            </button>
          </div>
        </div>

        {/* PLAYER */}
          <RoomPlayer
            roomId={id!}
            currentSong={room.currentSong ?? null}
            playerState={room.playerState ?? null}
            queue={queue}
            hostId={room.hostId}
          />

          {/* PLAYERS + QUEUE side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Players */}
          <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-6 shadow-[4px_4px_0_#1a1a2e]">
            <h2 className="text-lg font-black text-[#1a1a2e] mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#ff2d78]" />
              Players
              <span className="ml-auto text-sm text-[#1a1a2e]/40 font-semibold">
                {room.players.length}/{room.maxPlayers}
              </span>
            </h2>
            <div className="flex flex-col gap-2">
              {room.players.map((uid, i) => (
                <div
                  key={uid}
                  className="flex items-center gap-3 p-3 bg-[#fffbf0] border-2 border-[#1a1a2e] rounded-xl"
                >
                  <div className="w-8 h-8 bg-[#ff2d78] rounded-full border-2 border-[#1a1a2e] flex items-center justify-center text-white text-xs font-black">
                    {i + 1}
                  </div>
                 <span className="font-bold text-sm text-[#1a1a2e]">
                {room.playerNames?.[uid] ?? `Player ${i + 1}`}
                </span>
                  {uid === room.hostId && (
                    <Crown className="w-3 h-3 text-[#ffdd00] ml-auto" />
                  )}
                </div>
              ))}
            </div>
          </div>

         {showAddSong && <AddSongModal roomId={id!} onClose={() => setShowAddSong(false)} />}

      <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-6 shadow-[4px_4px_0_#1a1a2e] flex flex-col gap-4">
        <h2 className="text-lg font-black text-[#1a1a2e] flex items-center gap-2">
          <Music className="w-5 h-5 text-[#ff2d78]" />
          Song Queue
          <span className="ml-auto text-sm text-[#1a1a2e]/40 font-semibold">{queue.length} songs</span>
        </h2>

        {queue.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Music className="w-10 h-10 text-[#1a1a2e]/20 mb-3" />
            <p className="text-[#1a1a2e]/40 font-semibold text-sm">Wala pang songs.</p> 
            <p className="text-[#1a1a2e]/30 text-xs mt-1">Add songs to start the session!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
            {queue.map((song, i) => (
              <div key={song.id} className="flex items-center gap-3 p-3 bg-[#fffbf0] border-2 border-[#1a1a2e] rounded-xl">
                <span className="text-xs font-black text-[#1a1a2e]/30 w-5 shrink-0">{i + 1}</span>
                <img src={song.thumbnail} className="w-12 h-9 object-cover rounded-lg border border-[#1a1a2e] shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-black text-xs text-[#1a1a2e] line-clamp-1">{song.title}</p>
                  <p className="text-xs text-[#1a1a2e]/40 font-semibold">by {song.addedBy}</p>
                </div>
                {user?.uid === room.hostId && (
                  <button
                    onClick={() => updateDoc(doc(db, 'rooms', id!), { currentSong: song })}
                    className="shrink-0 w-8 h-8 bg-[#ff2d78] hover:bg-[#ff0060] text-white rounded-lg border-2 border-[#1a1a2e] flex items-center justify-center shadow-[2px_2px_0_#1a1a2e] hover:shadow-none transition-all"
                  >
                    <Play className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
                      </div>
        )}

        <button
          onClick={() => setShowAddSong(true)}
          className="w-full py-3 rounded-xl border-2 border-[#1a1a2e] font-black text-[#1a1a2e] bg-[#ffdd00] hover:bg-[#ffc800] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-sm flex items-center justify-center gap-2">
          <Music className="w-4 h-4" /> Add a Song
        </button>
      </div>
        </div>
      </div>
    </div>
  )
}