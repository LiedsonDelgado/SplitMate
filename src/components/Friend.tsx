import friendPic from '../assets/friend.jpg'
import { ArrowUpRight } from "lucide-react"
import '../styles/components.css'

export function Friend() {
  return (
    <div className="friend">
      <div className="flex items-center gap-2">
        <div className="frined-img-container">
          <img 
            className="friend-img"
            src={friendPic} 
          />
        </div>

        <div>
          <h3 className="friend-name">
            Friend Name
          </h3>
          <p className="friend-debt">
            Deve ####$##
          </p>
        </div>
      </div>

      <button className="friend-btn">
        Dividir
        <ArrowUpRight size={18}/>
      </button>
    </div>
  )

}