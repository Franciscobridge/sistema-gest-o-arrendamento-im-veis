import Link from "next/link";

export default function ArrendamentosProprietarioPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">Arrendamentos</h1>
      <p className="mt-2 text-neutral-600">
        Contratos ativos e histórico de arrendamentos. (Funcionalidade a
        implementar.)
      </p>
      <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-8 text-center text-neutral-500">
        Ainda não tens arrendamentos.
      </div>
    </div>
  );
}
