
"use client";

import { useEffect, useState } from "react";
import FormularioMovimentacao from "../components/FormularioMovimentacao";
import CardsFinanceiros from "../components/CardsFinanceiros";
import GraficosFinanceiros from "../components/GraficosFinanceiros";
import PainelMovimentacoes, {
  type Transaction,
} from "../components/PainelMovimentacoes";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      name: "Salário",
      date: "23/12/2026",
      category: "Receitas",
      amount: 4250,
      type: "income",
    },
    {
      name: "Mercado",
      date: "22/12/2026",
      category: "Alimentação",
      amount: 320.5,
      type: "expense",
    },
    {
      name: "Academia",
      date: "21/12/2026",
      category: "Saúde",
      amount: 89.9,
      type: "expense",
    },
    {
      name: "Freelance",
      date: "20/12/2026",
      category: "Receitas",
      amount: 800,
      type: "income",
    },
  ]);

  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar movimentações salvas
  useEffect(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch {
        localStorage.removeItem("transactions");
      }
    }

    setIsLoaded(true);
  }, []);

  // Salvar movimentações no LocalStorage
  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions, isLoaded]);

  // Calcular receitas
  const receitas = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calcular despesas
  const despesas = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calcular saldo
  const saldo = receitas - despesas;

  // Adicionar movimentação
  function adicionarMovimentacao(transaction: Transaction) {
    setTransactions((prevTransactions) => [
      transaction,
      ...prevTransactions,
    ]);
  }

  // Excluir movimentação
  function removerMovimentacao(index: number) {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((_, i) => i !== index)
    );
  }

  return (
    <main className="min-h-screen bg-[#0d1220] text-white md:flex">
      {/* Sidebar */}
      <aside className="flex w-full flex-col border-b border-white/10 bg-[#171e30] p-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div>
          <h1 className="text-2xl font-bold text-violet-400">
            Meu Financeiro
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Organize. Planeje. Conquiste.
          </p>
        </div>

        <nav className="mt-10 flex gap-3 md:flex-col">
          <a
            className="rounded-xl bg-violet-600 px-4 py-3 font-medium"
            href="#"
          >
            Início
          </a>

          <a
            className="rounded-xl px-4 py-3 text-slate-400 hover:bg-white/5"
            href="#"
          >
            Transações
          </a>

          <a
            className="rounded-xl px-4 py-3 text-slate-400 hover:bg-white/5"
            href="#"
          >
            Relatórios
          </a>

          <a
            className="rounded-xl px-4 py-3 text-slate-400 hover:bg-white/5"
            href="#"
          >
            Configurações
          </a>
        </nav>

        <div className="mt-auto hidden rounded-2xl border border-white/10 p-5 md:block">
          <p className="text-sm text-slate-300">
            Grandes sonhos começam com um bom planejamento!
          </p>
        </div>
      </aside>

      {/* Conteúdo principal */}
      <section className="min-w-0 flex-1 p-5 md:p-8">
        {/* Cabeçalho */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">
              Olá, Mauro! 
            </h2>

            <p className="mt-2 text-slate-400">
              Aqui está um resumo das suas finanças.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#171e30] px-4 py-3 text-sm text-slate-300">
            Dezembro de 2026
          </div>
        </header>

        {/* Cards financeiros */}
        <CardsFinanceiros
          receitas={receitas}
          despesas={despesas}
          saldo={saldo}
        />

        {/* Formulário de movimentação */}
        <FormularioMovimentacao onAdd={adicionarMovimentacao} />

        {/* Gráficos financeiros */}
        <GraficosFinanceiros transactions={transactions} />

        {/* Movimentações */}
        <PainelMovimentacoes
          transactions={transactions}
          onDelete={removerMovimentacao}
        />
      </section>
    </main>
  );
}
