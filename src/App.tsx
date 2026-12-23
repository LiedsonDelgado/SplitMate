import './styles/App.css'
import { Friends } from "./components/Friends"
import { Stander } from './components/Stander'
import { useContext } from 'react'
import { FriendContext } from './context/FriendContext'
import { AddFriendForm } from './components/AddFriendForm'
import { Bill } from './components/bill'

function App() {
  const [state] = useContext(FriendContext)!
  const  selectedFriend =  state.friends.find(friend => friend.id === state.selectedFriendId)

  return (
    <div className='app-container'>
      <Friends/>

      {state.activeForm === 'NONE' && <Stander/>}
      {state.activeForm === 'ADD_FRIEND' && <AddFriendForm/>}
      {state.activeForm === 'BILL' && selectedFriend && <Bill key={selectedFriend.id}/>}
    </div>
  )
}

export default App
