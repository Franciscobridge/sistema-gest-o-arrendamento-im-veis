import Link from "next/link";

export default function MeusImoveisPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">Meus imóveis</h1>
      <p className="mt-2 text-neutral-600">
        Lista dos imóveis que publicaste. (Funcionalidade a implementar.)
      </p>
      <Link
        href="/dashboard/proprietario/imoveis/novo"
        className="mt-6 inline-block rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white transition hover:bg-emerald-700"
      >
        Publicar imóvel
      </Link>
      <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-8 text-center text-neutral-500">
        Ainda não tens imóveis publicados.
      </div>
    </div>
  );
}
