import Link from "next/link";

export default function ContactosProprietarioPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900">Pedidos de contacto</h1>
      <p className="mt-2 text-neutral-600">
        Mensagens de inquilinos interessados nos teus imóveis. (Funcionalidade a
        implementar.)
      </p>
      <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-8 text-center text-neutral-500">
        Ainda não tens pedidos de contacto.
      </div>
    </div>
  );
}
