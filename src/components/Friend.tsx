import { ArrowUpRight } from "lucide-react"
import '../styles/components.css'
import type { FriendProps } from '../types'
import { useContext } from "react"
import { FriendContext } from "../context/FriendContext"

export function Friend({friend}: FriendProps) {
  const [, dispatch] = useContext(FriendContext)!
  const { id, name, profilePicture, balance } = friend
  const status = friend.balance > 0 ? 'credit' : friend.balance < 0 ? 'debt' : 'zero'

  return (
    <div className="friend">
      <div className="flex items-center gap-2">
        <div className="frined-img-container">
          <img 
            className="friend-img"
            src={profilePicture} 
          />
        </div>

        <div>
          <h3 className="friend-name">
            {name}
          </h3>
          <p className={`friend-debt friend-debt--${status}`}>
            {balance > 0 && `${name} deve-te ${balance} CVE.`}
            {balance < 0 && `Deves ${-balance} CVE a ${name}.`}
            {balance === 0 && 'Está tudo acertado.'}
          </p>
        </div>
      </div>

      <button className="friend-btn" onClick={() => dispatch({type: "SELECTED_FRIEND", value: {id} })}>
        Dividir
        <ArrowUpRight size={18}/>
      </button>
    </div>
  )

}