
export type Transaction = {
  name: string;
  date: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

type PainelMovimentacoesProps = {
  transactions: Transaction[];
  onDelete: (index: number) => void;
};

export default function PainelMovimentacoes({
  transactions,
  onDelete,
}: PainelMovimentacoesProps) {
  return (
    <div className="mt-6 rounded-2xl border border-white/5 bg-[#171e30] p-6">

      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Últimas movimentações
        </h3>
      </div>

      <div className="space-y-5">
        {transactions.length > 0 ? (
          transactions.map((transaction, index) => (
            <div
              key={`${transaction.name}-${index}`}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0"
            >
              <div>
                <p className="font-medium">
                  {transaction.name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {transaction.date} · {transaction.category}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <p
                  className={`font-semibold ${
                    transaction.type === "income"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"} R${" "}
                  {transaction.amount.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </p>

                <button
                  type="button"
                  onClick={() => onDelete(index)}
                  className="rounded-lg px-3 py-2 text-sm text-rose-400 transition hover:bg-rose-400/10"
                  title="Excluir movimentação"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-400">
            Nenhuma movimentação cadastrada.
          </p>
        )}
      </div>

    </div>
  );
}
