
import { useReducer, type ReactNode } from 'react'
import { FriendContext } from './FriendContext'
import type { FriendState } from '../types'
import { friendsReducer } from '../reducer/friendsReducer'
import { mockFriends } from '../test/friends'

const initialState: FriendState = {
  friends: mockFriends,
  selectedFriendId: null,
  activeForm: 'NONE'
}

export const SplitmateProvider = ({children}: {children: ReactNode}) => {
  const value = useReducer(friendsReducer, initialState)

  return <FriendContext.Provider value={value}>{children}</FriendContext.Provider>
}
