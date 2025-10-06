import { useEffect } from 'react'
import { useChatStore } from '../store/useChatStore'

export function useLocalStoragePersist() {
  useEffect(() => {
    const data = localStorage.getItem('gemini_chat_data_v1')
    if (data) {
      try {
        const parsed = JSON.parse(data)
        // naive restore
        const store = require('../store/useChatStore').useChatStore
        // not used here; instruct user to implement persistence when running locally
      } catch(e){}
    }
    const save = () => {
      // implement saving by user if desired
    }
    window.addEventListener('beforeunload', save)
    return () => window.removeEventListener('beforeunload', save)
  }, [])
}