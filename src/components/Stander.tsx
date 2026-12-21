import { Bitcoin } from "lucide-react";


export function Stander() {
  return (
    <div className="bg-surface-gradient flex flex-col items-center justify-center rounded-2xl shadow-2xl shadow-black/30 p-6 md:p-16 w-[380px]">
      <div className="bg-primary-muted p-5 rounded-xl">
        <Bitcoin size={28}/>
      </div>

      <h2 className="text-xl font-bold">
        Está na hora de dividir!
      </h2>
      <p className="text-sm text-primary mt-5 text-center">
        Escolha um amigo para acertarem as contas ou adiciona alguém à tua lista.
      </p>
      <span className="mt-5 text-xs text-violet-700">
        Simples - Justo - Sem dramas
      </span>
    </div>
  )
}