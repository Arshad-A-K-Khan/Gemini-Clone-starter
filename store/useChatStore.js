import create from 'zustand'

const persistKey = 'gemini_chat_data_v1'

const initial = {
  chatrooms: [
    { id: 1, name: 'Welcome' }
  ],
  messages: {
    1: [
      { id: 100, sender: 'ai', text: 'Welcome to Gemini clone!', createdAt: new Date().toISOString() }
    ]
  }
}

export const useChatStore = create((set, get) => ({
  ...initial,
  addChatroom: (name) => {
    const id = Date.now()
    set(state => ({ chatrooms: [...state.chatrooms, { id, name }] }))
    set(state => ({ messages: { ...state.messages, [id]: [] } }))
  },
  deleteChatroom: (id) => {
    set(state => ({ chatrooms: state.chatrooms.filter(c => c.id !== id) }))
    set(state => {
      const copy = { ...state.messages }
      delete copy[id]
      return { messages: copy }
    })
  },
  addMessage: (roomId, message) => {
    set(state => ({ messages: { ...state.messages, [roomId]: [...(state.messages[roomId]||[]), message] } }))
  },
  getMessages: (roomId) => {
    return get().messages[roomId] || []
  }
}))