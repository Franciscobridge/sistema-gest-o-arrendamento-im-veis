"use client"
import Link from "next/link";

export default function NovoImovelPage() {
  return (
    <div>
      <Link
        href="/dashboard/proprietario"
        className="mb-6 inline-flex items-center text-sm text-neutral-600 transition hover:text-neutral-900"
      >
        ← Voltar ao dashboard
      </Link>
      <h1 className="text-2xl font-bold text-neutral-900">Publicar imóvel</h1>
      <p className="mt-2 text-neutral-600">
        Preenche os dados do imóvel para que os inquilinos o possam ver.
        (Funcionalidade a implementar.)
      </p>
      <form className="mt-8 max-w-xl space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="titulo" className="block text-sm font-medium text-neutral-700">
            Título
          </label>
          <input
            id="titulo"
            type="text"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
            placeholder="Ex: T2 com varanda em Lisboa"
          />
        </div>
        <div>
          <label htmlFor="descricao" className="block text-sm font-medium text-neutral-700">
            Descrição
          </label>
          <textarea
            id="descricao"
            rows={4}
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
            placeholder="Descreve o imóvel..."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tipologia" className="block text-sm font-medium text-neutral-700">
              Tipologia
            </label>
            <select
              id="tipologia"
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900"
            >
              <option value="">Selecionar</option>
              <option value="t1">T1</option>
              <option value="t2">T2</option>
              <option value="t3">T3</option>
            </select>
          </div>
          <div>
            <label htmlFor="preco" className="block text-sm font-medium text-neutral-700">
              Preço (€/mês)
            </label>
            <input
              id="preco"
              type="number"
              className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
              placeholder="0"
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-6 py-2 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
        >
          Publicar
        </button>
      </form>
    </div>
  );
}
