
type CardsFinanceirosProps = {
  receitas: number;
  despesas: number;
  saldo: number;
};

export default function CardsFinanceiros({
  receitas,
  despesas,
  saldo,
}: CardsFinanceirosProps) {
  const formatarMoeda = (valor: number) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <div className="rounded-2xl border border-white/5 bg-[#171e30] p-6">
        <p className="text-sm text-slate-400">Receitas</p>
        <h3 className="mt-3 text-2xl font-bold text-emerald-400">
          {formatarMoeda(receitas)}
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Total recebido
        </p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#171e30] p-6">
        <p className="text-sm text-slate-400">Despesas</p>
        <h3 className="mt-3 text-2xl font-bold text-rose-400">
          {formatarMoeda(despesas)}
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Total gasto
        </p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-[#171e30] p-6">
        <p className="text-sm text-slate-400">Saldo atual</p>
        <h3 className="mt-3 text-2xl font-bold text-violet-400">
          {formatarMoeda(saldo)}
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Receitas menos despesas
        </p>
      </div>
    </div>
  );
}
