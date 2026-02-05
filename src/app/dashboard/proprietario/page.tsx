import Link from "next/link";

export default function DashboardProprietarioPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">
        Área do proprietário
      </h1>
      <p className="mt-2 text-neutral-600">
        Gerir os teus imóveis, pedidos de contacto e arrendamentos. Aqui tens
        uma visão geral da tua atividade na plataforma.
      </p>

      {/* Estatísticas (placeholders) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-emerald-600">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Imóveis publicados
          </p>
          <p className="text-xs text-neutral-500">
            Anúncios ativos na plataforma
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Visualizações (30 dias)
          </p>
          <p className="text-xs text-neutral-500">
            Total de visualizações dos teus anúncios
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Pedidos de contacto
          </p>
          <p className="text-xs text-neutral-500">
            Mensagens de inquilinos interessados
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <p className="text-2xl font-bold text-neutral-900">0</p>
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Arrendamentos ativos
          </p>
          <p className="text-xs text-neutral-500">
            Contratos em vigor
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Meus imóveis</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Lista dos imóveis que publicaste. Adiciona fotos e descrição,
            edita preço ou remove anúncios. Os inquilinos veem aqui os teus
            anúncios.
          </p>
          <Link
            href="/dashboard/proprietario/imoveis"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver imóveis →
          </Link>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Pedidos de contacto</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Mensagens de inquilinos interessados nos teus imóveis. Responde
            pela plataforma para combinar visitas ou esclarecer dúvidas. Tudo
            fica registado.
          </p>
          <Link
            href="/dashboard/proprietario/contactos"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver contactos →
          </Link>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-neutral-900">Arrendamentos</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Contratos ativos e histórico de arrendamentos. Consulta recibos,
            datas de pagamento e dados do inquilino (quando aplicável).
          </p>
          <Link
            href="/dashboard/proprietario/arrendamentos"
            className="mt-4 inline-block text-sm font-medium text-emerald-600 hover:underline"
          >
            Ver arrendamentos →
          </Link>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-neutral-900">Publicar novo imóvel</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Adiciona um imóvel com fotos, descrição, tipologia, preço e
          equipamentos. Os inquilinos poderão ver o anúncio, contactar-te e
          formalizar o arrendamento pela plataforma.
        </p>
        <Link
          href="/dashboard/proprietario/imoveis/novo"
          className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
        >
          Publicar imóvel
        </Link>
      </div>

      {/* Dica / conteúdo útil */}
      <div className="mt-8 rounded-xl border border-emerald-100 bg-emerald-50 p-5">
        <h3 className="font-medium text-neutral-900">Dica</h3>
        <p className="mt-2 text-sm text-neutral-700">
          Anúncios com boas fotos e descrição detalhada (localização,
          transportes, equipamentos) recebem mais contactos. Indica a data de
          disponibilidade e se aceitas animais ou fiador.
        </p>
      </div>
    </div>
  );
}
