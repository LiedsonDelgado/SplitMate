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
    <div className='app'>
      <header className='app-header'>
        <h1 className='app-logo'>÷ Split<span>Mate</span></h1>
        <p>As contas dividem-se. As amizades não.</p>
      </header>

      <main className='app-container'>
      <Friends/>

      {state.activeForm === 'NONE' && <Stander/>}
      {state.activeForm === 'ADD_FRIEND' && <AddFriendForm/>}
      {state.activeForm === 'BILL' && selectedFriend && <Bill key={selectedFriend.id}/>}
      </main>

      <footer className='app-footer'>SplitMate • Feito para partilhar.</footer>
    </div>
  )
}

export default App