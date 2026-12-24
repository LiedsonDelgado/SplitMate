import { useEffect, useRef, useState, useContext } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Plus, X } from "lucide-react";
import type { AddNewFriendForm } from "../types";
import { FriendContext } from "../context/FriendContext";

export function AddFriendForm() {
  // Hooks
  const [, dispatch] = useContext(FriendContext)!
  const closeForm = () => dispatch({type: "CLOSE_FORM"})
  const [form, setForm] = useState<AddNewFriendForm>({ name: "", profilePicture: "" });
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // Effects
  useEffect(() => {
    nameRef.current?.focus();
  },[]);

  // Helpers
  type Errors = Partial<Record<keyof AddNewFriendForm, string>>;

  const isValidUrl = (value: string): boolean => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };

  const validate = ({ name, profilePicture }: AddNewFriendForm): Errors => {
    const errors: Errors = {};

    if (name.trim().length < 2) {
      errors.name = "Indica o nome do amigo (pelo menos 2 letras).";
    }

    if (profilePicture.trim() === "") {
      errors.profilePicture = "Indica o endereço (URL) da fotografia.";
    } else if (!isValidUrl(profilePicture.trim())) {
      errors.profilePicture = "O endereço tem de ser um URL válido (começar por http:// ou https://).";
    }

    return errors;
  };

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const labelClass = "text-sm font-semibold";
  const fieldClass = "rounded-xl border bg-bg/60 px-4 py-3 focus-within:border-primary";
  const inputClass = "w-full bg-transparent outline-none placeholder:text-text-subtle";

  // Event Handlers
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as keyof AddNewFriendForm;
    setForm((previous) => ({ ...previous, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid) return;

    dispatch({
      type: "ADD_FRIEND",
      value: {
        id: Date.now(),
        name: form.name.trim(),
        profilePicture: form.profilePicture.trim(),
        balance: 0
      }
    })
  };

  // Render Logic
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="
        bg-surface-gradient text-text flex w-full flex-col gap-5 rounded-2xl 
        border border-border p-6 shadow-2xl shadow-black/30 md:w-[380px]
      "
    >
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary-muted p-3 text-primary">
            <Plus size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Novo amigo</h2>
            <p className="text-sm text-text-muted">Mais um para dividir as contas!</p>
          </div>
        </div>

        <button
          type="button"
          onClick={closeForm}
          aria-label="Fechar formulário"
          title="Fechar"
          className="cursor-pointer rounded-lg bg-primary-soft p-2 text-primary transition-all hover:brightness-125"
        >
          <X size={16} />
        </button>
      </header>

      <div className="flex flex-col gap-2">
        <label htmlFor="friend-name" className={labelClass}>
          Nome
        </label>
        <div className={`${fieldClass} ${submitted && errors.name ? "border-debt" : "border-border"}`}>
          <input
            id="friend-name"
            ref={nameRef}
            name="name"
            type="text"
            placeholder="Como se chama?"
            value={form.name}
            onChange={handleChange}
            aria-invalid={submitted && !!errors.name}
            className={inputClass}
          />
        </div>
        {submitted && errors.name && (
          <p role="alert" className="text-xs text-debt">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="friend-picture" className={labelClass}>
          Fotografia (URL)
        </label>
        <div
          className={`${fieldClass} ${submitted && errors.profilePicture ? "border-debt" : "border-border"}`}
        >
          <input
            id="friend-picture"
            name="profilePicture"
            type="url"
            inputMode="url"
            placeholder="https://..."
            value={form.profilePicture}
            onChange={handleChange}
            aria-invalid={submitted && !!errors.profilePicture}
            className={inputClass}
          />
        </div>
        {submitted && errors.profilePicture && (
          <p role="alert" className="text-xs text-debt">
            {errors.profilePicture}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-400 to-violet-500 px-4 py-3 font-bold text-white transition-all hover:brightness-110"
        >
          Adicionar amigo
          <Plus size={18} />
        </button>
        <button
          type="button"
          onClick={closeForm}
          className="cursor-pointer rounded-xl border border-border px-4 py-3 font-semibold text-text-muted transition-all hover:bg-primary-subtle"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}