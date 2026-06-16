import { create } from 'zustand'
import { auth } from '../lib/firebaseApp'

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
}

interface RoomStore {
  currentRoom: Room | null
  isCreating: boolean
  isJoining: boolean
  error: string | null
  createRoom: (data: Omit<Room, 'id' | 'code' | 'createdAt' | 'players' | 'playerNames'>) => Promise<string>
  joinRoom: (code: string, userId: string) => Promise<string>
  clearError: () => void
}

export const useRoomStore = create<RoomStore>((set) => ({
  currentRoom: null,
  isCreating: false,
  isJoining: false,
  error: null,

  createRoom: async (data) => {
    set({ isCreating: true, error: null })
    try {
      const { db } = await import('../lib/firebaseApp')
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')

      const code = Math.random().toString(36).substring(2, 8).toUpperCase()

      const docRef = await addDoc(collection(db, 'rooms'), {
        ...data,
        code,
        createdAt: serverTimestamp(),
        players: [data.hostId],
        playerNames: { [data.hostId]: data.hostName },
        })

      const room = { ...data, id: docRef.id, code, createdAt: Date.now(), players: [data.hostId], playerNames: { [data.hostId]: data.hostName } }
      set({ currentRoom: room, isCreating: false })
      return docRef.id
    } catch (err: any) {
    console.error('createRoom error:', err)
    set({ error: err.message ?? 'Something went wrong', isCreating: false })
    throw err
    }
  },

joinRoom: async (code, userId) => {
    set({ isJoining: true, error: null })
    try {
      const { db } = await import('../lib/firebaseApp')
      const { collection, query, where, getDocs, doc, updateDoc, arrayUnion } = await import('firebase/firestore')

      // find room by code
      const q = query(collection(db, 'rooms'), where('code', '==', code.toUpperCase()))
      const snap = await getDocs(q)

      if (snap.empty) {
        set({ error: 'Room not found. Check the code and try again.', isJoining: false })
        throw new Error('Room not found')
      }

      const roomDoc = snap.docs[0]
      const roomData = roomDoc.data() as Room

      if (roomData.players.length >= roomData.maxPlayers) {
        set({ error: 'Room is full!', isJoining: false })
        throw new Error('Room full')
      }

      if (!roomData.players.includes(userId)) {
        await updateDoc(doc(db, 'rooms', roomDoc.id), {
            players: arrayUnion(userId),
            [`playerNames.${userId}`]: auth.currentUser?.displayName ?? 'Anonymous',
        })
      }

      set({ isJoining: false })
      return roomDoc.id
    } catch (err: any) {
      console.error('joinRoom error:', err)
      set({ error: err.message ?? 'Something went wrong', isJoining: false })
      throw err
    }
  },

  clearError: () => set({ error: null }),
}))