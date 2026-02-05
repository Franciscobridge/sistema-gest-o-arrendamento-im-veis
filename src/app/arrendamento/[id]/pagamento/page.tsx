import Link from "next/link";

const IMOVEIS: Record<string, { titulo: string; preco: number }> = {
  "1": { titulo: "T2 com varanda em Lisboa", preco: 950 },
  "2": { titulo: "Apartamento T1 renovado", preco: 720 },
  "3": { titulo: "Moradia T3 com jardim", preco: 1200 },
  "4": { titulo: "T2 luminoso junto ao metro", preco: 1100 },
  "5": { titulo: "Estúdio mobilado no centro", preco: 550 },
  "6": { titulo: "T3 com terraço e vistas", preco: 1650 },
};

const TAXA_PLATAFORMA_PERCENT = 5;

export default async function PagamentoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const imovel = IMOVEIS[id];

  if (!imovel) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center">
        <h1 className="text-xl font-semibold text-neutral-900">
          Imóvel não encontrado
        </h1>
        <Link
          href="/imoveis"
          className="mt-4 inline-block text-emerald-600 hover:underline"
        >
          Ver imóveis
        </Link>
      </div>
    );
  }

  const taxaPlataforma = (imovel.preco * TAXA_PLATAFORMA_PERCENT) / 100;
  const total = imovel.preco + taxaPlataforma;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/arrendamento/${id}`}
        className="mb-6 inline-flex items-center text-sm text-neutral-600 transition hover:text-neutral-900"
      >
        ← Voltar
      </Link>

      {/* Stepper */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium text-neutral-500">
          1
        </span>
        <span className="h-0.5 w-8 bg-emerald-400" aria-hidden />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-medium text-white">
          2
        </span>
        <span className="h-0.5 w-8 bg-neutral-300" aria-hidden />
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 font-medium text-neutral-500">
          3
        </span>
        <span className="ml-2 text-neutral-500">
          Resumo → Pagamento → Confirmação
        </span>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900">Pagamento</h1>
        <p className="mt-2 text-neutral-600">
          Completa o pagamento para formalizar o arrendamento. O valor é
          processado de forma segura e recebes o contrato e o recibo na área de
          conta.
        </p>

        <div className="mt-8 space-y-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
          <div className="flex justify-between text-neutral-700">
            <span>{imovel.titulo}</span>
            <span>{imovel.preco} €</span>
          </div>
          <div className="flex justify-between text-neutral-600">
            <span>Taxa da plataforma ({TAXA_PLATAFORMA_PERCENT}%)</span>
            <span>{taxaPlataforma.toFixed(2)} €</span>
          </div>
          <p className="text-xs text-neutral-500">
            A taxa cobre a intermediação, contrato digital, recibos e suporte.
          </p>
          <div className="flex justify-between border-t border-neutral-200 pt-3 font-semibold text-neutral-900">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium text-neutral-700">
          Método de pagamento
        </p>
        <div className="mt-2 flex gap-3">
          <button
            type="button"
            className="rounded-lg border-2 border-emerald-600 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 disabled:opacity-60"
          >
            Cartão de crédito/débito
          </button>
          <button
            type="button"
            className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:opacity-60"
          >
            MB Way
          </button>
        </div>

        <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label
              htmlFor="cartao"
              className="block text-sm font-medium text-neutral-700"
            >
              Número do cartão
            </label>
            <input
              id="cartao"
              type="text"
              placeholder="1234 5678 9012 3456"
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="validade"
                className="block text-sm font-medium text-neutral-700"
              >
                Validade
              </label>
              <input
                id="validade"
                type="text"
                placeholder="MM/AA"
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
              />
            </div>
            <div>
              <label
                htmlFor="cvv"
                className="block text-sm font-medium text-neutral-700"
              >
                CVV
              </label>
              <input
                id="cvv"
                type="text"
                placeholder="123"
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            Pagar {total.toFixed(2)} €
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
          <span className="flex items-center gap-2">
            <span aria-hidden>🔒</span> Pagamento seguro (SSL)
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden>✓</span> Dados protegidos (PCI DSS)
          </span>
        </div>

        <p className="mt-6 text-center text-xs text-neutral-500">
          Ao pagar, aceitas os Termos e Condições e a Política de Privacidade.
          A percentagem da plataforma é cobrada para manter o serviço, o
          contrato digital e o suporte. Em caso de dúvidas, contacta o suporte.
        </p>
      </div>
    </div>
  );
}
