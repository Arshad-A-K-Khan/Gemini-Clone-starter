import create from 'zustand'

export const useAuthStore = create((set) => ({
  isAuthed: false,
  login: () => set({ isAuthed: true }),
  logout: () => set({ isAuthed: false })
}))