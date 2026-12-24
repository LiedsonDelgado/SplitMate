import { useContext, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import type { BillFormErrors, Payer } from "../types";
import { FriendContext } from "../context/FriendContext";

// Arredonda a 2 casas decimais (evita resultados como 0.30000000000000004)
const round = (value: number) => Math.round(value * 100) / 100;

const fieldClass = "flex items-center gap-2 rounded-xl border bg-bg/60 px-4 py-3 focus-within:border-primary";
const inputClass = "w-full bg-transparent outline-none placeholder:text-text-subtle";

export function Bill() {
  // Hooks
  const [state, dispatch] = useContext(FriendContext)!;
  // Os inputs guardam texto, para os campos poderem começar vazios
  const [billValue, setBillValue] = useState("");
  const [userExpense, setUserExpense] = useState("");
  const [paidBy, setPaidBy] = useState<Payer>("USER");
  const [submitted, setSubmitted] = useState(false);

  const friend = state.friends.find((f) => f.id === state.selectedFriendId);

  // Helpers
  const total = Number(billValue);
  const mine = Number(userExpense);
  const isComplete = billValue !== "" && userExpense !== "";
  const friendExpense = isComplete && mine >= 0 && mine <= total ? round(total - mine) : 0;

  const errors: BillFormErrors = { billValue: "", userExpense: "" };

  if (billValue === "") errors.billValue = "Indica o valor total da conta.";
  else if (total <= 0) errors.billValue = "O total tem de ser superior a zero.";

  if (userExpense === "") errors.userExpense = "Indica a tua despesa (pode ser 0).";
  else if (mine < 0) errors.userExpense = "A despesa não pode ser negativa.";
  else if (billValue !== "" && mine > total) errors.userExpense = "A tua despesa não pode ser superior ao total.";

  // Mostra o erro depois de escrever no campo ou de tentar confirmar
  const billError = (submitted || billValue !== "") && errors.billValue;
  const expenseError = (submitted || userExpense !== "") && errors.userExpense;

  // Event Handlers
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (!friend || errors.billValue || errors.userExpense) return;

    // Positivo: o amigo deve-te. Negativo: tu deves ao amigo.
    const amount = paidBy === "USER" ? friendExpense : -round(mine);
    dispatch({ type: "SPLIT_BILL", value: { id: friend.id, amount } });
  };

  // Early Returns
  if (!friend) return null;

  // Render Logic
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="panel bg-surface-gradient flex flex-col gap-5 rounded-2xl border border-border p-6 shadow-2xl shadow-black/30"
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Acerto de contas</p>
          <h2 className="mt-3 text-2xl font-bold">Vamos dividir a conta!</h2>
          <p className="text-sm text-text-muted">
            Tu e <strong className="text-primary">{friend.name}</strong>, contas claras, amizade tranquila.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: "CLOSE_FORM" })}
          aria-label="Fechar formulário"
          title="Fechar"
          className="cursor-pointer rounded-lg bg-primary-soft p-2 text-primary hover:brightness-125"
        >
          <X size={16} />
        </button>
      </header>

      <div className="flex flex-col gap-2">
        <label htmlFor="bill-value" className="text-sm font-semibold">💰 Valor total da conta</label>
        <div className={`${fieldClass} ${billError ? "border-debt" : "border-border"}`}>
          <input
            id="bill-value"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="0"
            autoFocus
            value={billValue}
            onChange={(e) => setBillValue(e.target.value)}
            aria-invalid={!!billError}
            className={inputClass}
          />
          <span className="text-xs text-text-subtle">CVE</span>
        </div>
        {billError && <p role="alert" className="text-xs text-debt">{billError}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="user-expense" className="text-sm font-semibold">🧍 A tua despesa</label>
        <div className={`${fieldClass} ${expenseError ? "border-debt" : "border-border"}`}>
          <input
            id="user-expense"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="0"
            value={userExpense}
            onChange={(e) => setUserExpense(e.target.value)}
            aria-invalid={!!expenseError}
            className={inputClass}
          />
          <span className="text-xs text-text-subtle">CVE</span>
        </div>
        {expenseError && <p role="alert" className="text-xs text-debt">{expenseError}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="friend-expense" className="text-sm font-semibold">👫 Despesa de {friend.name}</label>
        <div className={`${fieldClass} border-border opacity-60`}>
          <input id="friend-expense" type="number" readOnly value={friendExpense} className={inputClass} />
          <span className="text-xs text-text-subtle">CVE</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="paid-by" className="text-sm font-semibold">💳 Quem pagou a conta?</label>
        <select
          id="paid-by"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value as Payer)}
          className="cursor-pointer rounded-xl border border-border bg-bg px-4 py-3 focus:border-primary"
        >
          <option value="USER">Eu paguei</option>
          <option value="FRIEND">{friend.name} pagou</option>
        </select>
      </div>

      <dl className="grid grid-cols-[1fr_auto] gap-2 rounded-xl bg-bg/60 p-4 text-sm">
        <dt className="text-text-muted">Total da conta</dt>
        <dd className="font-bold">{total > 0 ? total : 0} CVE</dd>
        <dt className="text-text-muted">A tua parte</dt>
        <dd className="font-bold">{mine > 0 ? mine : 0} CVE</dd>
        <dt className="border-t border-border pt-2 text-text-muted">Parte de {friend.name}</dt>
        <dd className="border-t border-border pt-2 font-bold text-credit">{friendExpense} CVE</dd>
      </dl>

      <button
        type="submit"
        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-400 to-violet-500 px-4 py-3 font-bold text-white hover:brightness-110"
      >
        Confirmar divisão
        <ArrowRight size={18} />
      </button>
    </form>
  );
}