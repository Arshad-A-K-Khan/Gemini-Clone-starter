'use client'
import { useEffect, useRef, useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import toast from 'react-hot-toast'

export default function ChatRoom({ roomId }) {
  const messages = useChatStore((s) => s.getMessages(roomId))
  const addMessage = useChatStore((s) => s.addMessage)
  const [text, setText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [uploadPreview, setUploadPreview] = useState(null)
  const endRef = useRef()

  useEffect(() => {
    // auto-scroll
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const send = () => {
    if (!text && !uploadPreview) return
    addMessage(roomId, { id: Date.now(), sender: 'user', text, createdAt: new Date().toISOString(), image: uploadPreview })
    setText('')
    setUploadPreview(null)
    toast.success('Message sent')

    // Simulate typing and AI reply with throttling
    setIsTyping(true)
    setTimeout(() => {
      addMessage(roomId, { id: Date.now()+1, sender: 'ai', text: "This is a simulated Gemini reply.", createdAt: new Date().toISOString() })
      setIsTyping(false)
    }, 1400)
  }

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setUploadPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const copyText = (t) => {
    navigator.clipboard.writeText(t)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="flex flex-col h-[60vh]">
      <div className="flex-1 overflow-auto p-3 space-y-3 border rounded">
        {messages.map(m => (
          <div key={m.id} className={`max-w-xl ${m.sender === 'user' ? 'ml-auto text-right' : ''}`}>
            <div className="inline-block p-2 rounded-md bg-indigo-100">
              {m.image && <img src={m.image} alt="upload" className="max-w-xs mb-2 rounded" />}
              <div>{m.text}</div>
              <div className="text-xs text-gray-500 mt-1">{new Date(m.createdAt).toLocaleString()}</div>
            </div>
            <button onClick={() => copyText(m.text)} className="text-xs text-gray-400 ml-2">Copy</button>
          </div>
        ))}
        {isTyping && <div className="text-sm text-gray-500">Gemini is typing...</div>}
        <div ref={endRef} />
      </div>

      <div className="mt-3">
        {uploadPreview && <div className="mb-2">
          <img src={uploadPreview} className="max-w-xs rounded" alt="preview" />
        </div>}
        <div className="flex gap-2">
          <input type="file" onChange={onFile} />
          <input value={text} onChange={(e)=>setText(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Message..." />
          <button onClick={send} className="px-3 py-2 bg-blue-600 text-white rounded">Send</button>
        </div>
      </div>
    </div>
  )
}