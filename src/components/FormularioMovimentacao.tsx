
"use client";

import { useState, type FormEvent } from "react";
import type { Transaction } from "./PainelMovimentacoes";

type FormularioMovimentacaoProps = {
  onAdd: (transaction: Transaction) => void;
};

export default function FormularioMovimentacao({
  onAdd,
}: FormularioMovimentacaoProps) {
  const [name, setName] = useState(""); 
  const [category, setCategory] = useState("Alimentação");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      return;
    }

    const newTransaction: Transaction = {
      name,
      date: new Date().toLocaleDateString("pt-BR"),
      category,
      amount: Number(amount),
      type,
    };

    onAdd(newTransaction);

    setName("");
    setAmount("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-2xl border border-white/5 bg-[#171e30] p-6"
    >
      <h3 className="mb-5 text-lg font-semibold">
        Nova movimentação
      </h3>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <input
          type="text"
          placeholder="Descrição"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="rounded-xl border border-white/10 bg-[#0d1220] p-3 text-white outline-none focus:border-violet-500"
        />

        <select
          value={type}
          onChange={(event) =>
            setType(event.target.value as "income" | "expense")
          }
          className="rounded-xl border border-white/10 bg-[#0d1220] p-3 text-white"
        >
          <option value="expense">Despesa</option>
          <option value="income">Receita</option>
        </select>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-xl border border-white/10 bg-[#0d1220] p-3 text-white"
        >
          <option>Alimentação</option>
          <option>Transporte</option>
          <option>Saúde</option>
          <option>Lazer</option>
          <option>Moradia</option>
          <option>Receitas</option>
          <option>Outros</option>
        </select>

        <input
          type="number"
          placeholder="Valor (R$)"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="rounded-xl border border-white/10 bg-[#0d1220] p-3 text-white outline-none focus:border-violet-500"
        />

      </div>

      <button
        type="submit"
        className="mt-5 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
      >
        Adicionar movimentação
      </button>
    </form>
  );
}
