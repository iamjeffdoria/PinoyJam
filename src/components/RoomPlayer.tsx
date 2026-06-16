import { useState, useEffect, useRef } from 'react'
import { db, auth } from '../lib/firebaseApp'
import { doc, updateDoc } from 'firebase/firestore'
import { Play, Pause, SkipForward, Music2, ExternalLink } from 'lucide-react'

interface Song {
  id: string
  videoId: string
  title: string
  channel: string
  thumbnail: string
  addedBy: string
}

interface Props {
  roomId: string
  currentSong: Song | null
  playerState: { playing: boolean; videoId: string } | null
  queue: Song[]
  hostId: string
}

declare global {
  interface Window { YT: any; onYouTubeIframeAPIReady: () => void }
}

export default function RoomPlayer({ roomId, currentSong, playerState, queue, hostId }: Props) {
  const playerRef = useRef<any>(null)
  const isReadyRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [blockedVideoId, setBlockedVideoId] = useState<string | null>(null)
  const user = auth.currentUser
  const isHost = user?.uid === hostId

  useEffect(() => {
    if (window.YT && window.YT.Player) return
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    document.body.appendChild(tag)
  }, [])

  useEffect(() => {
    if (!currentSong) return
    setBlockedVideoId(null)

    const initPlayer = () => {
      if (playerRef.current && isReadyRef.current) {
        playerRef.current.loadVideoById(currentSong.videoId)
        return
      }
      playerRef.current = new window.YT.Player('yt-player', {
        height: '100%',
        width: '100%',
        videoId: currentSong.videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          disablekb: 1,
        },
        events: {
          onReady: () => { isReadyRef.current = true },
          onError: (e: any) => {
            setBlockedVideoId(currentSong.videoId)
          },
          onStateChange: (e: any) => {
            const playing = e.data === window.YT.PlayerState.PLAYING
            setIsPlaying(playing)
            if (isHost) {
              updateDoc(doc(db, 'rooms', roomId), {
                'playerState.playing': playing,
                'playerState.videoId': currentSong.videoId,
              })
            }
          }
        }
      })
    }

    if (window.YT && window.YT.Player) {
      initPlayer()
    } else {
      window.onYouTubeIframeAPIReady = initPlayer
    }
  }, [currentSong?.videoId])

  useEffect(() => {
    if (!playerRef.current || !isReadyRef.current || isHost) return
    if (!playerState) return
    if (playerState.playing) {
      playerRef.current.playVideo()
    } else {
      playerRef.current.pauseVideo()
    }
  }, [playerState?.playing, playerState?.videoId])

  const playSong = async (song: Song) => {
    await updateDoc(doc(db, 'rooms', roomId), {
      currentSong: song,
      playerState: { playing: true, videoId: song.videoId },
    })
  }

  const playNext = async () => {
    if (!queue.length) return
    const currentIndex = queue.findIndex(s => s.videoId === currentSong?.videoId)
    const next = queue[currentIndex + 1] ?? queue[0]
    await playSong(next)
  }

  const togglePlay = async () => {
    if (!playerRef.current) return
    const newPlaying = !isPlaying
    if (newPlaying) {
      playerRef.current.playVideo()
    } else {
      playerRef.current.pauseVideo()
    }
    await updateDoc(doc(db, 'rooms', roomId), {
      'playerState.playing': newPlaying,
    })
  }

  if (!currentSong) {
    return (
      <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl p-8 shadow-[4px_4px_0_#1a1a2e] flex flex-col items-center justify-center gap-3 text-center">
        <div className="w-16 h-16 bg-[#ff2d78]/10 rounded-2xl flex items-center justify-center">
          <Music2 className="w-8 h-8 text-[#ff2d78]" />
        </div>
        <p className="font-black text-[#1a1a2e]">Wala pang playing</p>
        <p className="text-sm text-[#1a1a2e]/40 font-semibold">
          {isHost ? 'Pick a song from the queue to start!' : 'Waiting for host to start a song...'}
        </p>
        {isHost && queue.length > 0 && (
          <button
            onClick={() => playSong(queue[0])}
            className="flex items-center gap-2 bg-[#ff2d78] hover:bg-[#ff0060] text-white font-black px-6 py-3 rounded-xl border-2 border-[#1a1a2e] shadow-[3px_3px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[2px] hover:translate-y-[2px] transition-all mt-2"
          >
            <Play className="w-4 h-4" /> Start Queue
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white border-2 border-[#1a1a2e] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1a1a2e]">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <div className="absolute inset-0">
          <div id="yt-player" className="w-full h-full" />
        </div>

        {blockedVideoId && (
          <div className="absolute inset-0 z-20 bg-[#1a1a2e] flex flex-col items-center justify-center gap-4 text-center px-6">
            <img
              src={currentSong.thumbnail}
              className="w-32 h-24 object-cover rounded-xl border-2 border-white/20"
            />
            <div>
              <p className="text-white font-black text-sm">{currentSong.title}</p>
              <p className="text-white/40 text-xs mt-1">Hindi pwedeng i-embed ang video na ito</p>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${blockedVideoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#ff2d78] hover:bg-[#ff0060] text-white font-black px-5 py-2.5 rounded-xl border-2 border-white/20 text-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Watch on YouTube
            </a>
            {isHost && (
              <button
                onClick={playNext}
                className="flex items-center gap-2 bg-[#ffdd00] hover:bg-[#ffc800] text-[#1a1a2e] font-black px-5 py-2.5 rounded-xl border-2 border-white/20 text-sm transition-colors"
              >
                <SkipForward className="w-4 h-4" /> Skip to Next
              </button>
            )}
          </div>
        )}

        {!isHost && !blockedVideoId && (
          <div className="absolute inset-0 z-10" />
        )}
      </div>

      <div className="p-4 border-t-2 border-[#1a1a2e]">
        <div className="flex items-center gap-3">
          <img
            src={currentSong.thumbnail}
            className="w-14 h-10 object-cover rounded-lg border-2 border-[#1a1a2e] shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="font-black text-sm text-[#1a1a2e] line-clamp-1">{currentSong.title}</p>
            <p className="text-xs text-[#1a1a2e]/50 font-semibold">{currentSong.channel}</p>
          </div>

          {isHost && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={togglePlay}
                disabled={!!blockedVideoId}
                className="w-10 h-10 bg-[#ff2d78] hover:bg-[#ff0060] text-white rounded-xl border-2 border-[#1a1a2e] flex items-center justify-center shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all disabled:opacity-40"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={playNext}
                className="w-10 h-10 bg-[#ffdd00] hover:bg-[#ffc800] text-[#1a1a2e] rounded-xl border-2 border-[#1a1a2e] flex items-center justify-center shadow-[2px_2px_0_#1a1a2e] hover:shadow-[1px_1px_0_#1a1a2e] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          )}

          {!isHost && (
            <span className="text-xs text-[#1a1a2e]/30 font-semibold shrink-0">Host controls</span>
          )}
        </div>
      </div>
    </div>
  )
}