
import { useReducer, useEffect, type ReactNode } from 'react'
import { FriendContext } from './FriendContext'
import type { FriendState, Friend } from '../types'
import { friendsReducer } from '../reducer/friendsReducer'
import { mockFriends } from '../test/friends'

const initialState: FriendState = {
  friends: mockFriends,
  selectedFriendId: null,
  activeForm: 'NONE'
}

function isFriend(value: unknown): value is Friend {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    Number.isSafeInteger(value.id) &&
    'name' in value &&
    typeof value.name === 'string' &&
    'profilePicture' in value &&
    typeof value.profilePicture === 'string' &&
    'balance' in value &&
    typeof value.balance === 'number' &&
    Number.isFinite(value.balance)
  )
}

function loadInitialState(state: FriendState): FriendState {
  try {
    const savedFriends = localStorage.getItem('splitmate:friends')

    if (savedFriends === null) {
      return state
    }

    const friends: unknown = JSON.parse(savedFriends)

    if (!Array.isArray(friends) || !friends.every(isFriend)) {
      return state
    }

    return {
      ...state,
      friends
    }

  } catch {
    return state
  }
}

export const SplitmateProvider = ({children}: {children: ReactNode}) => {
  const value = useReducer(friendsReducer, initialState, loadInitialState)

  const [state] = value

  useEffect(() => {
    try {
      localStorage.setItem(
        'splitmate:friends',
        JSON.stringify(state.friends)
      )
    } catch (error) {
      console.warn('Não foi possível guardar os amigos.', error)
    }
  }, [state.friends])

  return <FriendContext.Provider value={value}>{children}</FriendContext.Provider>
}
