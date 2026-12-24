
import type { Transaction } from "./PainelMovimentacoes";

type GraficosFinanceirosProps = {
  transactions: Transaction[];
};

const categoryColors: Record<string, string> = {
  Alimentação: "bg-rose-400",
  Transporte: "bg-blue-400",
  Lazer: "bg-amber-400",
  Outros: "bg-violet-400",
};

function obterUltimosMeses() {
  const meses = [];
  const hoje = new Date();

  for (let i = 5; i >= 0; i--) {
    const data = new Date(
      hoje.getFullYear(),
      hoje.getMonth() - i,
      1
    );

    meses.push({
      mes: data.getMonth(),
      ano: data.getFullYear(),
      nome: data.toLocaleDateString("pt-BR", {
        month: "short",
      }),
    });
  }

  return meses;
}

export default function GraficosFinanceiros({
  transactions,
}: GraficosFinanceirosProps) {
  // Dados fictícios para demonstrar o gráfico mensal
  const dadosFicticios = [
    { income: 3200, expense: 1800 },
    { income: 4100, expense: 2300 },
    { income: 3500, expense: 2100 },
    { income: 4600, expense: 2800 },
    { income: 3900, expense: 2500 },
    { income: 4250, expense: 3200 },
  ];

  const monthlyData = obterUltimosMeses().map((month, index) => ({
    ...month,
    ...dadosFicticios[index],
  }));

  const maxValue = Math.max(
    ...monthlyData.map((month) =>
      Math.max(month.income, month.expense)
    ),
    1
  );

  const expensesByCategory = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce<Record<string, number>>((totals, transaction) => {
      const category = transaction.category;
      totals[category] = (totals[category] || 0) + transaction.amount;
      return totals;
    }, {});

  const totalExpenses = Object.values(expensesByCategory).reduce(
    (total, amount) => total + amount,
    0
  );

  const categories = Object.entries(expensesByCategory).map(
    ([name, amount]) => ({
      name,
      amount,
      percentage:
        totalExpenses > 0
          ? (amount / totalExpenses) * 100
          : 0,
      color: categoryColors[name] || "bg-violet-400",
    })
  );

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">

      {/* Comparativo financeiro */}
      <div className="rounded-2xl border border-white/5 bg-[#171e30] p-6">
        <h3 className="text-lg font-semibold">
          Resumo financeiro
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Comparativo de receitas e despesas
        </p>

        <div className="mt-8 flex h-52 items-end justify-around gap-3 border-b border-white/10 pb-2">
          {monthlyData.map((month) => (
            <div
              key={`${month.ano}-${month.mes}`}
              className="flex h-full flex-col items-center justify-end gap-1"
            >
              <div className="flex flex-1 items-end gap-1">
                <div
                  className="w-3 rounded-t bg-emerald-400 sm:w-5"
                  style={{
                    height: `${(month.income / maxValue) * 100}%`,
                  }}
                  title={`Receitas: R$ ${month.income}`}
                />

                <div
                  className="w-3 rounded-t bg-rose-400 sm:w-5"
                  style={{
                    height: `${(month.expense / maxValue) * 100}%`,
                  }}
                  title={`Despesas: R$ ${month.expense}`}
                />
              </div>

              <span className="text-xs text-slate-400">
                {month.nome}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center gap-6 text-sm text-slate-400">
          <span>🟢 Receitas</span>
          <span>🔴 Despesas</span>
        </div>
      </div>

      {/* Despesas por categoria */}
      <div className="rounded-2xl border border-white/5 bg-[#171e30] p-6">
        <h3 className="text-lg font-semibold">
          Por categoria
        </h3>

        <div className="mt-8 space-y-6">
          {categories.length > 0 ? (
            categories.map((category) => (
              <div key={category.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">
                    {category.name}
                  </span>

                  <span className="text-slate-400">
                    {category.percentage.toFixed(1)}%
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-700">
                  <div
                    className={`h-2 rounded-full ${category.color}`}
                    style={{
                      width: `${category.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-400">
              Nenhuma despesa cadastrada ainda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
