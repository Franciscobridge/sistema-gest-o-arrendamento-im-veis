import Link from "next/link";

export default function DashboardInquilinoPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">
        Área do inquilino
      </h1>
      <p className="mt-2 text-neutral-600">
        Os teus arrendamentos, mensagens com proprietários e imóveis guardados.
        Aqui tens uma visão geral da tua atividade na plataforma.
      </p>

      {/* Estatísticas (placeholders) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-emerald-600">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Arrendamentos ativos
          </p>
          <p className="text-xs text-neutral-500">
            Contratos em vigor
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Mensagens não lidas
          </p>
          <p className="text-xs text-neutral-500">
            Conversas com proprietários
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Favoritos
          </p>
          <p className="text-xs text-neutral-500">
            Imóveis guardados
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">—</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Próximo pagamento
          </p>
          <p className="text-xs text-neutral-500">
            Data e valor da próxima renda
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Meus arrendamentos</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Contratos ativos e histórico de arrendamentos. Descarrega o
            contrato e os recibos de pagamento em PDF.
          </p>
          <Link
            href="/dashboard/inquilino/arrendamentos"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver arrendamentos →
          </Link>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Mensagens</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Conversas com proprietários sobre imóveis. Responde aqui para
            combinar visitas, esclarecer dúvidas ou formalizar arrendamentos.
          </p>
          <Link
            href="/dashboard/inquilino/mensagens"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver mensagens →
          </Link>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Favoritos</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Imóveis que guardaste para comparar. Clica para ver detalhes ou
            contactar o proprietário.
          </p>
          <Link
            href="/dashboard/inquilino/favoritos"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver favoritos →
          </Link>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-neutral-900">Procurar imóveis</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Pesquisa imóveis por localização, tipologia e preço. Guarda
          favoritos e contacta os proprietários pela plataforma.
        </p>
        <Link
          href="/imoveis"
          className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
        >
          Ver imóveis
        </Link>
      </div>

      {/* Atividade recente (placeholder) */}
      <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
        <h3 className="font-medium text-neutral-900">Atividade recente</h3>
        <p className="mt-2 text-sm text-neutral-500">
          Ainda não há atividade. Quando contactares proprietários, fizeres
          arrendamentos ou guardares favoritos, aparecerá aqui um resumo.
        </p>
      </div>
    </div>
  );
}
