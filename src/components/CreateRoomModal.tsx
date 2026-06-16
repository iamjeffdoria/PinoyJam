import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Mic, Music, Users, Lock, Globe } from 'lucide-react'
import { useRoomStore } from '../store/roomStore'
import { auth } from '../lib/firebaseApp'

interface Props {
  onClose: () => void
}

export default function CreateRoomModal({ onClose }: Props) {
  const navigate = useNavigate()
  const { createRoom, isCreating, error } = useRoomStore()
  const [roomName, setRoomName] = useState('')
  const [maxPlayers, setMaxPlayers] = useState(8)
  const [isPrivate, setIsPrivate] = useState(false)
  const [vibe, setVibe] = useState('All Genres')

  const handleCreate = async () => {
    const user = auth.currentUser
    if (!user || !roomName.trim()) return
    try {
      const roomId = await createRoom({
        name: roomName.trim(),
        maxPlayers,
        vibe,
        isPrivate,
        hostId: user.uid,
        hostName: user.displayName ?? 'Anonymous',
      })
      onClose()
      navigate(`/room/${roomId}`)
    } catch (_) {}
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-[#1a1a2e]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white border-2 border-[#1a1a2e] rounded-2xl shadow-[8px_8px_0_#1a1a2e] z-10">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-[#1a1a2e]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#ff2d78] rounded-xl flex items-center justify-center border-2 border-[#1a1a2e]">
              <Mic className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-black text-[#1a1a2e]">Gawa ng Room</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-[#1a1a2e] hover:bg-gray-50 shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">

          {/* Room Name */}
          <div>
            <label className="block text-sm font-black text-[#1a1a2e] mb-1">
              Room Name
            </label>
            <input
              type="text"
              placeholder="e.g. Barkada Night Out 🎉"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              maxLength={30}
              className="w-full border-2 border-[#1a1a2e] rounded-xl px-4 py-3 text-[#1a1a2e] placeholder:text-[#1a1a2e]/30 focus:outline-none focus:border-[#ff2d78] bg-[#fffbf0] font-semibold transition-colors"
            />
          </div>

          {/* Max Players */}
          <div>
            <label className="block text-sm font-black text-[#1a1a2e] mb-1">
              Max Players <span className="text-[#ff2d78]">{maxPlayers}</span>
            </label>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#1a1a2e]/40 shrink-0" />
              <input
                type="range"
                min={2}
                max={20}
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                className="w-full accent-[#ff2d78]"
              />
            </div>
            <div className="flex justify-between text-xs text-[#1a1a2e]/40 font-semibold mt-1">
              <span>2</span>
              <span>20</span>
            </div>
          </div>

          {/* Vibe */}
          <div>
            <label className="block text-sm font-black text-[#1a1a2e] mb-2">
              Vibe
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['OPM Only', 'All Genres', 'Hugot Mode'].map((v) => (
                <button
                  key={v}
                  onClick={() => setVibe(v)}
                  className={`flex items-center justify-center gap-1 py-2 px-3 rounded-xl border-2 border-[#1a1a2e] text-xs font-black transition-all shadow-[2px_2px_0_#1a1a2e]
                    ${vibe === v
                      ? 'bg-[#ff2d78] text-white border-[#ff2d78] shadow-none'
                      : 'text-[#1a1a2e] bg-[#fffbf0] hover:bg-[#ff2d78] hover:text-white hover:border-[#ff2d78] hover:shadow-none'
                    }`}
                >
                  <Music className="w-3 h-3" /> {v}
                </button>
              ))}
            </div>
          </div>

          {/* Private Toggle */}
          <div className="flex items-center justify-between p-4 bg-[#fffbf0] border-2 border-[#1a1a2e] rounded-xl">
            <div className="flex items-center gap-2">
              {isPrivate
                ? <Lock className="w-4 h-4 text-[#ff2d78]" />
                : <Globe className="w-4 h-4 text-[#1a1a2e]/50" />
              }
              <div>
                <p className="text-sm font-black text-[#1a1a2e]">
                  {isPrivate ? 'Private Room' : 'Public Room'}
                </p>
                <p className="text-xs text-[#1a1a2e]/50">
                  {isPrivate ? 'Only people with the code can join' : 'Anyone can discover and join'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsPrivate(!isPrivate)}
              className={`w-12 h-6 rounded-full border-2 border-[#1a1a2e] transition-all relative ${isPrivate ? 'bg-[#ff2d78]' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 bg-white border-2 border-[#1a1a2e] rounded-full transition-all ${isPrivate ? 'left-6' : 'left-0.5'}`} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-2 p-6 pt-0">
          {error && (
            <p className="text-[#ff2d78] text-xs font-semibold text-center">{error}</p>
          )}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border-2 border-[#1a1a2e] font-black text-[#1a1a2e] hover:bg-gray-50 shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={!roomName.trim() || isCreating}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-[#1a1a2e] font-black text-[#1a1a2e] bg-[#ffdd00] hover:bg-[#ffc800] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-[3px_3px_0_#1a1a2e] disabled:translate-x-0 disabled:translate-y-0"
            >
              <Mic className="w-4 h-4" />
              {isCreating ? 'Creating...' : 'Create Room'}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}