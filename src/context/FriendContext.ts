import { createContext } from 'react'
import type { FriendContextType } from '../types'

export const FriendContext = createContext<FriendContextType | null>(null)
