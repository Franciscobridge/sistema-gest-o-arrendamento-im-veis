import Link from "next/link";
import FormularioContactar from "./formularioContactar";
import { ArrowLeft } from "lucide-react";

// Dados de exemplo para mostrar o imóvel no topo
const IMOVEIS: Record<string, { titulo: string; localizacao: string; preco: number }> = {
  "1": { titulo: "T2 com varanda em Lisboa", localizacao: "Lisboa, Arroios", preco: 950 },
  "2": { titulo: "Apartamento T1 renovado", localizacao: "Porto, Cedofeita", preco: 720 },
  "3": { titulo: "Moradia T3 com jardim", localizacao: "Sintra, Massamá", preco: 1200 },
  "4": { titulo: "T2 luminoso junto ao metro", localizacao: "Lisboa, Campo de Ourique", preco: 1100 },
  "5": { titulo: "Estúdio mobilado no centro", localizacao: "Braga, Centro", preco: 550 },
  "6": { titulo: "T3 com terraço e vistas", localizacao: "Cascais, Estoril", preco: 1650 },
};

export default async function ContactarProprietarioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const imovel = IMOVEIS[id];

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/imoveis/${id}`}
        className="mb-6 gap-1.5 inline-flex items-center text-sm text-neutral-600 transition hover:text-neutral-900"
      >
        <ArrowLeft size={15} />
        Voltar ao imóvel
      </Link>

      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-neutral-900">
          Contactar proprietário
        </h1>
        <p className="mt-2 text-neutral-600">
          Envia uma mensagem sobre o imóvel. O proprietário receberá o teu
          contacto pela plataforma e poderá responder ou combinar uma visita.
        </p>

        {/* Referência ao imóvel */}
        {imovel && (
          <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
            <p className="text-xs font-medium uppercase text-neutral-500">
              Imóvel em questão
            </p>
            <p className="mt-1 font-semibold text-neutral-900">{imovel.titulo}</p>
            <p className="text-sm text-neutral-600">{imovel.localizacao}</p>
            <p className="mt-1 text-sm font-medium text-neutral-700">
              {imovel.preco} € / mês
            </p>
          </div>
        )}

        <FormularioContactar />

        <p className="mt-6 text-center text-xs text-neutral-500">
          Ao enviar, o teu contacto e mensagem são enviados ao proprietário pela
          CasaArrenda. A conversa pode continuar na área de conta (Mensagens).
        </p>
      </div>
    </div>
  );
}
