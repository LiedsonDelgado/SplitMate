import { Plus } from "lucide-react";
import '../styles/components.css'
import { Friend } from "./Friend";

export function Friends() {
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
          3 amigos
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <Friend/>
        <Friend/>
        <Friend/>
      </div>

      <button className="friends-add-btn">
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