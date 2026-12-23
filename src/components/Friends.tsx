import { Plus } from "lucide-react";
import '../styles/components.css'
import { Friend } from "./Friend";
import { useContext } from "react";
import { FriendContext } from "../context/FriendContext";

export function Friends() {
  const [state, dispatch] = useContext(FriendContext)!

  return (
    <div className="friends ">
      <div className="friends-header">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            A tua equipa
          </p>
          <h2 className="text-2xl font-bold">
            Os Teus amigos
          </h2>
        </div>
        <span className="friends-count">
          {state.friends.length} {state.friends.length === 1 ? 'amigo' : 'amigos'}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {state.friends.map(friend => (
          <Friend key={friend.id} friend={friend}/>
        ))}
      </div>

      <button 
        className="friends-add-btn"
        onClick={() => dispatch({type: 'OPEN_ADD_FRIEND'})}
      >
        <Plus size={18}/>
        Adicionar amigo
      </button>

      <div className="friends-separator"></div>

      <p className="frinds-span">
        <Plus size={16}/>
        Partilhar momentos, não preocupações.
      </p>
    </div>
  )

}