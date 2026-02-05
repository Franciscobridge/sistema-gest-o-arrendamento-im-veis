import Image from "next/image";
import Link from "next/link";



export function ImovelCard({ imovel }: any) {
  return (
    <Link
      key={imovel.id}
      href={`/imoveis/${imovel.id}`}
      className="group flex overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-lg hover:-translate-y-0.5 sm:flex-row"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-neutral-200 sm:aspect-square sm:w-72">
        <Image
          src={imovel.image}
          alt={imovel.titulo}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 288px"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <span className="font-medium text-emerald-600">
            {imovel.tipologia}
          </span>
          <span>•</span>
          <span>{imovel.area} m²</span>
          <span>•</span>
          <span>{imovel.quartos} quartos</span>
          <span>•</span>
          <span>{imovel.wc} casa(s) de banho</span>
        </div>
        <h2 className="mt-2 font-semibold text-neutral-900 group-hover:text-emerald-700 sm:text-lg">
          {imovel.titulo}
        </h2>
        <p className="mt-1 text-sm text-neutral-600">
          {imovel.localizacao}
        </p>
        {imovel.equipamentos.length > 0 && (
          <p className="mt-2 text-xs text-neutral-500">
            {imovel.equipamentos.slice(0, 3).join(" • ")}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <p className="text-lg font-semibold text-neutral-900">
            {imovel.preco} €{" "}
            <span className="text-sm font-normal text-neutral-500">
              / mês
            </span>
          </p>
          <span className="text-sm text-emerald-600 group-hover:underline">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  )
} 