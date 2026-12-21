import './styles/App.css'
import { Friends } from "./components/Friends"
import { Stander } from './components/Stander'

function App() {
  return (
    <div className='app-container'>
      <Friends/>
      <Stander/>
    </div>
  )
}

export default App
