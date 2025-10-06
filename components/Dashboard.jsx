'use client'
import { useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import ChatRoom from './ChatRoom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/useAuthStore'

export default function Dashboard() {
  const chatrooms = useChatStore((s) => s.chatrooms)
  const addChatroom = useChatStore((s) => s.addChatroom)
  const deleteChatroom = useChatStore((s) => s.deleteChatroom)
  const logout = useAuthStore((s) => s.logout)

  const [name, setName] = useState('')
  const [active, setActive] = useState(null)

  const create = () => {
    if (!name.trim()) return toast.error('Enter chatroom name')
    addChatroom(name.trim())
    setName('')
    toast.success('Chatroom created')
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="col-span-1 bg-white p-4 rounded shadow">
        <div className="flex items-center justify-between mb-3 text-black">
          <h2 className="font-semibold">Chatrooms</h2>
          <button onClick={logout} className="text-sm text-red-500">Logout</button>
        </div>
        <div className="mb-3">
          <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full p-2 border rounded text-black" placeholder="New chatroom title" />
          <button onClick={create} className="mt-2 w-full px-3 py-2 bg-blue-600 text-white rounded">Create</button>
        </div>

        <div className="space-y-2">
          {chatrooms.length === 0 && <div className="text-sm text-black">No chatrooms yet</div>}
          {chatrooms.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-2 border rounded hover:bg-gray-50 text-black">
              <button onClick={() => setActive(c.id)} className="text-left">{c.name}</button>
              <div>
                <button onClick={() => { deleteChatroom(c.id); toast.success('Deleted') }} className="text-sm text-red-500 mr-2">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-2 bg-white p-4 rounded shadow">
        {active ? <ChatRoom roomId={active} /> : <div className="text-black">Select a chatroom to begin</div>}
      </div>
    </div>
  )
}