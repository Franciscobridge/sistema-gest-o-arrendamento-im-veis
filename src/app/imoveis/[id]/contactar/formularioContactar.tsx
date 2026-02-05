"use client"

export default function FormularioContactar() {
  return (
    <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-neutral-700">
          Nome completo
        </label>
        <input
          id="nome"
          type="text"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          placeholder="O teu nome"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          placeholder="email@exemplo.com"
        />
      </div>
      <div>
        <label htmlFor="telefone" className="block text-sm font-medium text-neutral-700">
          Telefone (opcional)
        </label>
        <input
          id="telefone"
          type="tel"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          placeholder="+351 912 345 678"
        />
        <p className="mt-1 text-xs text-neutral-500">
          Útil para o proprietário combinar visitas ou esclarecer dúvidas.
        </p>
      </div>
      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Pedir visita ao imóvel? (opcional)
        </label>
        <input
          type="date"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900"
          aria-label="Data preferida para visita"
        />
        <p className="mt-1 text-xs text-neutral-500">
          Indica uma data preferida. O proprietário confirmará disponibilidade.
        </p>
      </div>
      <div>
        <label htmlFor="mensagem" className="block text-sm font-medium text-neutral-700">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          rows={5}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 placeholder:text-neutral-400"
          placeholder="Escreve aqui a tua mensagem. Por exemplo: interesse no imóvel, quando precisas de entrar, se tens fiador, se pretendes visita em data X, etc."
        />
        <p className="mt-1 text-xs text-neutral-500">
          Dica: menciona quando precisas de entrar e se tens fiador ou caução,
          para agilizar a resposta.
        </p>
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-emerald-600 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        Enviar mensagem
      </button>
    </form>
  )
}
