import { useState } from 'react'
import { X, Search, Music, Plus, Loader } from 'lucide-react'
import { db, auth } from '../lib/firebaseApp'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

interface Props {
  roomId: string
  onClose: () => void
}

interface YTVideo {
  videoId: string
  title: string
  channel: string
  thumbnail: string
}

export default function AddSongModal({ roomId, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<YTVideo[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [addingId, setAddingId] = useState<string | null>(null)
  const [error, setError] = useState('')

const search = async () => {
  if (!query.trim()) return
  setIsSearching(true)
  setError('')
  try {
    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=15&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`
    )
    const searchData = await searchRes.json()
    if (searchData.error) throw new Error(searchData.error.message)
    const ids = searchData.items.map((i: any) => i.id.videoId).join(',')

    const detailRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=status,snippet&id=${ids}&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`
    )
    const detailData = await detailRes.json()

    const embeddable = detailData.items
      .filter((item: any) => item.status.embeddable)
      .map((item: any) => ({
        videoId: item.id,
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.medium.url,
      }))

    setResults(embeddable)
    if (embeddable.length === 0) setError('No playable results. Try a different search.')
  } catch (err: any) {
    setError(err.message ?? 'Search failed')
  } finally {
    setIsSearching(false)
  }
}
  const addSong = async (video: YTVideo) => {
    const user = auth.currentUser
    if (!user) return
    setAddingId(video.videoId)
    try {
      await addDoc(collection(db, 'rooms', roomId, 'queue'), {
        videoId: video.videoId,
        title: video.title,
        channel: video.channel,
        thumbnail: video.thumbnail,
        addedBy: user.displayName ?? 'Anonymous',
        addedById: user.uid,
        addedAt: serverTimestamp(),
      })
      onClose()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setAddingId(null)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-[#1a1a2e]/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white border-2 border-[#1a1a2e] rounded-2xl shadow-[8px_8px_0_#1a1a2e] z-10 flex flex-col max-h-[85vh]">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-[#1a1a2e] shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#ff2d78] rounded-xl flex items-center justify-center border-2 border-[#1a1a2e]">
              <Music className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-black text-[#1a1a2e]">Add a Song</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg border-2 border-[#1a1a2e] hover:bg-gray-50 shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="p-6 border-b-2 border-[#1a1a2e] shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search a song... e.g. Pag-ibig ni Hesus"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && search()}
              className="flex-1 border-2 border-[#1a1a2e] rounded-xl px-4 py-3 text-[#1a1a2e] placeholder:text-[#1a1a2e]/30 focus:outline-none focus:border-[#ff2d78] bg-[#fffbf0] font-semibold transition-colors text-sm"
            />
            <button
              onClick={search}
              disabled={isSearching || !query.trim()}
              className="flex items-center gap-2 bg-[#ff2d78] hover:bg-[#ff0060] text-white font-black px-4 py-3 rounded-xl border-2 border-[#1a1a2e] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-40 disabled:cursor-not-allowed text-sm"
            >
              {isSearching ? <Loader className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
          </div>
          {error && <p className="text-[#ff2d78] text-xs font-semibold mt-2">{error}</p>}
        </div>

        {/* Results */}
        <div className="overflow-y-auto flex-1 p-4 flex flex-col gap-3">
          {results.length === 0 && !isSearching && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Search className="w-10 h-10 text-[#1a1a2e]/20 mb-3" />
              <p className="text-[#1a1a2e]/40 font-semibold text-sm">Search for a song to add</p>
            </div>
          )}
          {results.map((video) => (
            <div
              key={video.videoId}
              className="flex items-center gap-3 p-3 bg-[#fffbf0] border-2 border-[#1a1a2e] rounded-xl"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-20 h-14 object-cover rounded-lg border-2 border-[#1a1a2e] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-black text-sm text-[#1a1a2e] line-clamp-2 leading-tight">{video.title}</p>
                <p className="text-xs text-[#1a1a2e]/50 font-semibold mt-1">{video.channel}</p>
              </div>
              <button
                onClick={() => addSong(video)}
                disabled={addingId === video.videoId}
                className="shrink-0 w-9 h-9 bg-[#ffdd00] hover:bg-[#ffc800] border-2 border-[#1a1a2e] rounded-xl flex items-center justify-center shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all disabled:opacity-40"
              >
                {addingId === video.videoId
                  ? <Loader className="w-4 h-4 animate-spin" />
                  : <Plus className="w-4 h-4" />
                }
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}